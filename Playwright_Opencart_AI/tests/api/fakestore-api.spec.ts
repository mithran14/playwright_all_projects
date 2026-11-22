import { test, expect, type APIRequestContext } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import path from 'path';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

type JsonRecord = Record<string, unknown>;
type ProductPayload = ReturnType<typeof RandomDataUtil.generateProductPayload>;
type UserPayload = ReturnType<typeof RandomDataUtil.generateUserPayload>;

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const AUTH_USERNAME = process.env.USERNAME ?? '';
const AUTH_PASSWORD = process.env.PASSWORD ?? '';
const PRODUCT_ID = getRequiredNumber('PRODUCT_ID');
const USER_ID = getRequiredNumber('USER_ID');
const CART_ID = getRequiredNumber('CART_ID');
const LIMIT = getRequiredNumber('LIMIT');
const START_DATE = getRequiredValue('START_DATE');
const END_DATE = getRequiredValue('END_DATE');
const CATEGORY = 'electronics';
const ajv = new Ajv({ allErrors: true });

function getRequiredValue(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`The ${name} environment variable must be configured.`);
  }
  return value;
}

function getRequiredNumber(name: string): number {
  const value = Number(getRequiredValue(name));
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`The ${name} environment variable must be a positive integer.`);
  }
  return value;
}

function apiUrl(route: string): string {
  return `${BASE_URL}${route}`;
}

function routeWithId(route: string, id: number): string {
  return route.replace('{id}', String(id));
}

function asRecord(value: unknown, description: string): JsonRecord {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`${description} should be a JSON object.`);
  }
  return value as JsonRecord;
}

function asArray(value: unknown, description: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`${description} should be a JSON array.`);
  }
  return value;
}

function numberField(record: JsonRecord, name: string, description: string): number {
  const value = record[name];
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`${description}.${name} should be a finite number.`);
  }
  return value;
}

function stringField(record: JsonRecord, name: string, description: string): string {
  const value = record[name];
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`${description}.${name} should be a non-empty string.`);
  }
  return value;
}

function assertProductResponse(value: unknown, description: string): JsonRecord {
  const product = asRecord(value, description);
  numberField(product, 'id', description);
  stringField(product, 'title', description);
  numberField(product, 'price', description);
  stringField(product, 'description', description);
  stringField(product, 'category', description);
  stringField(product, 'image', description);

  const rating = asRecord(product.rating, `${description}.rating`);
  numberField(rating, 'rate', `${description}.rating`);
  numberField(rating, 'count', `${description}.rating`);
  return product;
}

function assertCartResponse(value: unknown, description: string): JsonRecord {
  const cart = asRecord(value, description);
  numberField(cart, 'id', description);
  numberField(cart, 'userId', description);
  stringField(cart, 'date', description);
  const products = asArray(cart.products, `${description}.products`);

  products.forEach((product, index) => {
    const item = asRecord(product, `${description}.products[${index}]`);
    numberField(item, 'productId', `${description}.products[${index}]`);
    numberField(item, 'quantity', `${description}.products[${index}]`);
  });
  return cart;
}

function assertSortedIds(items: unknown[], order: 'asc' | 'desc', description: string): void {
  const ids = items.map((item, index) =>
    numberField(asRecord(item, `${description}[${index}]`), 'id', `${description}[${index}]`),
  );
  const sortedIds = [...ids].sort((left, right) =>
    order === 'asc' ? left - right : right - left,
  );
  expect(ids, `${description} IDs should be sorted ${order}ending.`).toEqual(sortedIds);
}

function assertSchema(value: unknown, schemaFile: string, description: string): void {
  const schemaPath = path.resolve(process.cwd(), 'api', 'schemas', schemaFile);
  const schema = DataProvider.readJson(schemaPath);
  const validate = ajv.compile(schema);
  const valid = validate(value);
  const errors = validate.errors
    ?.map((error) => `${error.instancePath || '/'} ${error.message || 'schema mismatch'}`)
    .join('; ');

  expect(valid, `${description} should match ${schemaFile}. ${errors || ''}`).toBeTruthy();
}

async function createProduct(
  request: APIRequestContext,
  payload: ProductPayload,
): Promise<{ id: number; body: JsonRecord }> {
  const response = await request.post(apiUrl(Routes.CREATE_PRODUCT), { data: payload });
  expect(response.status(), 'Creating a product should return HTTP 201.').toBe(201);

  const body = asRecord(await response.json(), 'Created product response');
  const id = numberField(body, 'id', 'Created product response');
  expect(body, 'Created product response should include the submitted fields.').toMatchObject(
    payload,
  );
  return { id, body };
}

async function createUser(
  request: APIRequestContext,
  payload: UserPayload,
): Promise<{ id: number; body: JsonRecord }> {
  const response = await request.post(apiUrl(Routes.CREATE_USER), { data: payload });
  expect(response.status(), 'Creating a user should return HTTP 201.').toBe(201);

  const body = asRecord(await response.json(), 'Created user response');
  const id = numberField(body, 'id', 'Created user response');
  return { id, body };
}

function cartPayload(userId: number) {
  const payload = RandomDataUtil.generateCartPayload(userId);
  return {
    ...payload,
    products: [{ productId: PRODUCT_ID, quantity: payload.products[0].quantity }],
  };
}

async function createCart(request: APIRequestContext, payload: ReturnType<typeof cartPayload>) {
  const response = await request.post(apiUrl(Routes.CREATE_CART), { data: payload });
  expect(response.status(), 'Creating a cart should return HTTP 201.').toBe(201);

  const body = assertCartResponse(await response.json(), 'Created cart response');
  const id = numberField(body, 'id', 'Created cart response');
  expect(body, 'Created cart response should include the submitted user and products.').toMatchObject(
    payload,
  );
  return { id, body };
}

async function deleteCreatedResource(
  request: APIRequestContext,
  route: string,
  id: number,
  description: string,
): Promise<void> {
  const response = await request.delete(apiUrl(routeWithId(route, id)));
  expect(response.status(), `Cleaning up ${description} ${id} should return HTTP 200.`).toBe(200);
}

test.describe('FakeStore API Tests', () => {
  test.describe('Authentication', () => {
    test('POST - Successful login @master @sanity @api', async ({ request }) => {
      expect(AUTH_USERNAME, 'USERNAME must be configured for successful login.').toBeTruthy();
      expect(AUTH_PASSWORD, 'PASSWORD must be configured for successful login.').toBeTruthy();

      const response = await request.post(apiUrl(Routes.AUTH_LOGIN), {
        data: { username: AUTH_USERNAME, password: AUTH_PASSWORD },
      });
      expect(response.status(), 'Valid credentials should return HTTP 200.').toBe(200);

      const body = asRecord(await response.json(), 'Successful login response');
      const token = stringField(body, 'token', 'Successful login response');
      expect(token.length, 'Successful login should return a non-empty token.').toBeGreaterThan(0);
    });

    test('POST - Invalid login is rejected @master @sanity @api', async ({ request }) => {
      const response = await request.post(apiUrl(Routes.AUTH_LOGIN), {
        data: RandomDataUtil.generateInvalidLoginPayload(),
      });
      expect(response.status(), 'Invalid credentials should return HTTP 401.').toBe(401);

      const errorMessage = (await response.text()).trim();
      expect(errorMessage, 'Invalid login should explain the authentication failure.').toBe(
        'username or password is incorrect',
      );
    });
  });

  test.describe('Products', () => {
    test('GET - All products @master @sanity @api', async ({ request }) => {
      const response = await request.get(apiUrl(Routes.GET_ALL_PRODUCTS));
      expect(response.status(), 'GET all products should return HTTP 200.').toBe(200);

      const products = asArray(await response.json(), 'GET all products response');
      expect(products.length, 'The product list should not be empty.').toBeGreaterThan(0);
      products.forEach((product, index) =>
        assertProductResponse(product, `Product at index ${index}`),
      );
    });

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {
      const response = await request.get(
        apiUrl(routeWithId(Routes.GET_PRODUCT_BY_ID, PRODUCT_ID)),
      );
      expect(response.status(), 'GET product by ID should return HTTP 200.').toBe(200);

      const product = assertProductResponse(await response.json(), 'Product response');
      expect(numberField(product, 'id', 'Product response')).toBe(PRODUCT_ID);
    });

    test('GET - Products with limit @master @sanity @api', async ({ request }) => {
      const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
      const response = await request.get(apiUrl(route));
      expect(response.status(), 'GET products with limit should return HTTP 200.').toBe(200);

      const products = asArray(await response.json(), 'Limited products response');
      expect(products.length, 'The product count should match the requested limit.').toBe(LIMIT);
    });

    for (const order of ['asc', 'desc'] as const) {
      test(`GET - Products sorted ${order}ending @master @regression @api`, async ({
        request,
      }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', order);
        const response = await request.get(apiUrl(route));
        expect(response.status(), `Sorting products ${order}ending should return HTTP 200.`).toBe(
          200,
        );

        const products = asArray(await response.json(), `Products sorted ${order}ending response`);
        expect(products.length, 'The sorted product list should not be empty.').toBeGreaterThan(0);
        assertSortedIds(products, order, `Products sorted ${order}ending`);
      });
    }

    test('GET - All product categories @master @sanity @api', async ({ request }) => {
      const response = await request.get(apiUrl(Routes.GET_ALL_CATEGORIES));
      expect(response.status(), 'GET product categories should return HTTP 200.').toBe(200);

      const categories = asArray(await response.json(), 'Product categories response');
      expect(categories.length, 'The category list should not be empty.').toBeGreaterThan(0);
      categories.forEach((category, index) => {
        expect(typeof category, `Category at index ${index} should be a string.`).toBe('string');
      });
    });

    test('GET - Products by category @master @sanity @api', async ({ request }) => {
      const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY);
      const response = await request.get(apiUrl(route));
      expect(response.status(), 'GET products by category should return HTTP 200.').toBe(200);

      const products = asArray(await response.json(), 'Products by category response');
      expect(products.length, `The ${CATEGORY} category should contain products.`).toBeGreaterThan(
        0,
      );
      products.forEach((product, index) => {
        const productRecord = assertProductResponse(product, `Category product at index ${index}`);
        expect(productRecord.category, `Product ${index} should belong to ${CATEGORY}.`).toBe(
          CATEGORY,
        );
      });
    });

    test('POST - Create product @master @regression @api', async ({ request }) => {
      const created = await createProduct(request, RandomDataUtil.generateProductPayload());
      await deleteCreatedResource(request, Routes.DELETE_PRODUCT, created.id, 'product');
    });

    test('PUT - Update product @master @regression @api', async ({ request }) => {
      const created = await createProduct(request, RandomDataUtil.generateProductPayload());
      const updatedPayload = RandomDataUtil.generateUpdatedProductPayload();
      const response = await request.put(
        apiUrl(routeWithId(Routes.UPDATE_PRODUCT, created.id)),
        { data: updatedPayload },
      );
      expect(response.status(), 'Updating a product should return HTTP 200.').toBe(200);

      const updated = asRecord(await response.json(), 'Updated product response');
      expect(numberField(updated, 'id', 'Updated product response')).toBe(created.id);
      expect(updated, 'The updated product response should contain the requested values.').toMatchObject(
        updatedPayload,
      );
      await deleteCreatedResource(request, Routes.DELETE_PRODUCT, created.id, 'product');
    });

    test('DELETE - Delete product @master @regression @api', async ({ request }) => {
      const created = await createProduct(request, RandomDataUtil.generateProductPayload());
      const response = await request.delete(
        apiUrl(routeWithId(Routes.DELETE_PRODUCT, created.id)),
      );
      expect(response.status(), 'Deleting a product should return HTTP 200.').toBe(200);

    });
  });

  test.describe('Users', () => {
    test('GET - All users @master @sanity @api', async ({ request }) => {
      const response = await request.get(apiUrl(Routes.GET_ALL_USERS));
      expect(response.status(), 'GET all users should return HTTP 200.').toBe(200);

      const users = asArray(await response.json(), 'GET all users response');
      expect(users.length, 'The user list should not be empty.').toBeGreaterThan(0);
    });

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
      const response = await request.get(apiUrl(routeWithId(Routes.GET_USER_BY_ID, USER_ID)));
      expect(response.status(), 'GET user by ID should return HTTP 200.').toBe(200);

      const user = asRecord(await response.json(), 'User response');
      expect(numberField(user, 'id', 'User response')).toBe(USER_ID);
    });

    test('GET - Users with limit @master @sanity @api', async ({ request }) => {
      const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
      const response = await request.get(apiUrl(route));
      expect(response.status(), 'GET users with limit should return HTTP 200.').toBe(200);

      const users = asArray(await response.json(), 'Limited users response');
      expect(users.length, 'The user count should match the requested limit.').toBe(LIMIT);
    });

    for (const order of ['asc', 'desc'] as const) {
      test(`GET - Users sorted ${order}ending @master @regression @api`, async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', order);
        const response = await request.get(apiUrl(route));
        expect(response.status(), `Sorting users ${order}ending should return HTTP 200.`).toBe(200);

        const users = asArray(await response.json(), `Users sorted ${order}ending response`);
        expect(users.length, 'The sorted user list should not be empty.').toBeGreaterThan(0);
        assertSortedIds(users, order, `Users sorted ${order}ending`);
      });
    }

    test('POST - Create user @master @regression @api', async ({ request }) => {
      const created = await createUser(request, RandomDataUtil.generateUserPayload());
      await deleteCreatedResource(request, Routes.DELETE_USER, created.id, 'user');
    });

    test('PUT - Update user @master @regression @api', async ({ request }) => {
      const created = await createUser(request, RandomDataUtil.generateUserPayload());
      const updatedPayload = RandomDataUtil.generateUserUpdatePayload();
      const response = await request.put(
        apiUrl(routeWithId(Routes.UPDATE_USER, created.id)),
        { data: updatedPayload },
      );
      expect(response.status(), 'Updating a user should return HTTP 200.').toBe(200);

      const updated = asRecord(await response.json(), 'Updated user response');
      expect(updated, 'The updated user response should contain the requested values.').toMatchObject(
        updatedPayload,
      );
      await deleteCreatedResource(request, Routes.DELETE_USER, created.id, 'user');
    });

    test('DELETE - Delete user @master @regression @api', async ({ request }) => {
      const created = await createUser(request, RandomDataUtil.generateUserPayload());
      const response = await request.delete(
        apiUrl(routeWithId(Routes.DELETE_USER, created.id)),
      );
      expect(response.status(), 'Deleting a user should return HTTP 200.').toBe(200);

    });
  });

  test.describe('Carts', () => {
    test('GET - All carts @master @sanity @api', async ({ request }) => {
      const response = await request.get(apiUrl(Routes.GET_ALL_CARTS));
      expect(response.status(), 'GET all carts should return HTTP 200.').toBe(200);

      const carts = asArray(await response.json(), 'GET all carts response');
      expect(carts.length, 'The cart list should not be empty.').toBeGreaterThan(0);
      carts.forEach((cart, index) => assertCartResponse(cart, `Cart at index ${index}`));
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
      const response = await request.get(apiUrl(routeWithId(Routes.GET_CART_BY_ID, CART_ID)));
      expect(response.status(), 'GET cart by ID should return HTTP 200.').toBe(200);

      const cart = assertCartResponse(await response.json(), 'Cart response');
      expect(numberField(cart, 'id', 'Cart response')).toBe(CART_ID);
    });

    test('GET - Carts by date range @master @regression @api', async ({ request }) => {
      const route = Routes.GET_CARTS_BY_DATE_RANGE
        .replace('{startdate}', encodeURIComponent(START_DATE))
        .replace('{enddate}', encodeURIComponent(END_DATE));
      const response = await request.get(apiUrl(route));
      expect(response.status(), 'GET carts by date range should return HTTP 200.').toBe(200);

      const carts = asArray(await response.json(), 'Carts by date range response');
      const startTime = Date.parse(`${START_DATE}T00:00:00.000Z`);
      const endTime = Date.parse(`${END_DATE}T23:59:59.999Z`);
      carts.forEach((cart, index) => {
        const cartRecord = assertCartResponse(cart, `Date-range cart at index ${index}`);
        const cartTime = Date.parse(stringField(cartRecord, 'date', `Date-range cart ${index}`));
        expect(
          cartTime,
          `Cart ${index} should be on or after ${START_DATE}.`,
        ).toBeGreaterThanOrEqual(startTime);
        expect(cartTime, `Cart ${index} should be on or before ${END_DATE}.`).toBeLessThanOrEqual(
          endTime,
        );
      });
    });

    test('GET - Carts by user @master @sanity @api', async ({ request }) => {
      const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
      const response = await request.get(apiUrl(route));
      expect(response.status(), 'GET carts by user should return HTTP 200.').toBe(200);

      const carts = asArray(await response.json(), 'User carts response');
      carts.forEach((cart, index) => {
        const cartRecord = assertCartResponse(cart, `User cart at index ${index}`);
        expect(numberField(cartRecord, 'userId', `User cart ${index}`)).toBe(USER_ID);
      });
    });

    test('GET - Carts with limit @master @sanity @api', async ({ request }) => {
      const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
      const response = await request.get(apiUrl(route));
      expect(response.status(), 'GET carts with limit should return HTTP 200.').toBe(200);

      const carts = asArray(await response.json(), 'Limited carts response');
      expect(carts.length, 'The cart count should match the requested limit.').toBe(LIMIT);
    });

    for (const order of ['asc', 'desc'] as const) {
      test(`GET - Carts sorted ${order}ending @master @regression @api`, async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', order);
        const response = await request.get(apiUrl(route));
        expect(response.status(), `Sorting carts ${order}ending should return HTTP 200.`).toBe(200);

        const carts = asArray(await response.json(), `Carts sorted ${order}ending response`);
        expect(carts.length, 'The sorted cart list should not be empty.').toBeGreaterThan(0);
        assertSortedIds(carts, order, `Carts sorted ${order}ending`);
      });
    }

    test('POST - Create cart @master @regression @api', async ({ request }) => {
      const created = await createCart(request, cartPayload(USER_ID));
      await deleteCreatedResource(request, Routes.DELETE_CART, created.id, 'cart');
    });

    test('PUT - Update cart @master @regression @api', async ({ request }) => {
      const initialPayload = cartPayload(USER_ID);
      const created = await createCart(request, initialPayload);
      const generatedUpdate = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
      const updatedPayload = {
        ...generatedUpdate,
        products: [
          {
            productId: PRODUCT_ID,
            quantity: initialPayload.products[0].quantity + 1,
          },
        ],
      };
      const response = await request.put(
        apiUrl(routeWithId(Routes.UPDATE_CART, created.id)),
        { data: updatedPayload },
      );
      expect(response.status(), 'Updating a cart should return HTTP 200.').toBe(200);

      const updated = assertCartResponse(await response.json(), 'Updated cart response');
      expect(numberField(updated, 'id', 'Updated cart response')).toBe(created.id);
      expect(updated, 'The updated cart should contain the requested product quantity.').toMatchObject(
        updatedPayload,
      );
      await deleteCreatedResource(request, Routes.DELETE_CART, created.id, 'cart');
    });

    test('DELETE - Delete cart @master @regression @api', async ({ request }) => {
      const created = await createCart(request, cartPayload(USER_ID));
      const response = await request.delete(
        apiUrl(routeWithId(Routes.DELETE_CART, created.id)),
      );
      expect(response.status(), 'Deleting a cart should return HTTP 200.').toBe(200);

    });
  });

  test.describe('Response schemas', () => {
    test('GET - Product response schema @master @regression @api', async ({ request }) => {
      const response = await request.get(
        apiUrl(routeWithId(Routes.GET_PRODUCT_BY_ID, PRODUCT_ID)),
      );
      expect(response.status(), 'GET product for schema validation should return HTTP 200.').toBe(200);
      assertSchema(await response.json(), 'product_api_schema.json', 'Product response');
    });

    test('GET - User response schema @master @regression @api', async ({ request }) => {
      const response = await request.get(apiUrl(routeWithId(Routes.GET_USER_BY_ID, USER_ID)));
      expect(response.status(), 'GET user for schema validation should return HTTP 200.').toBe(200);
      assertSchema(await response.json(), 'user_api_schema.json', 'User response');
    });

    test('GET - Cart response schema @master @regression @api', async ({ request }) => {
      const response = await request.get(apiUrl(routeWithId(Routes.GET_CART_BY_ID, CART_ID)));
      expect(response.status(), 'GET cart for schema validation should return HTTP 200.').toBe(200);
      assertSchema(await response.json(), 'cart_api_schema.json', 'Cart response');
    });
  });

  test.describe.serial('Product CRUD workflow', () => {
    test('POST -> PUT -> DELETE product @master @end-to-end @api', async ({ request }) => {
      const payload = RandomDataUtil.generateProductPayload();
      const created = await createProduct(request, payload);
      const updatedPayload = RandomDataUtil.generateUpdatedProductPayload();

      const updateResponse = await request.put(
        apiUrl(routeWithId(Routes.UPDATE_PRODUCT, created.id)),
        { data: updatedPayload },
      );
      expect(updateResponse.status(), 'Workflow product update should return HTTP 200.').toBe(200);

      const updated = asRecord(await updateResponse.json(), 'Workflow updated product response');
      expect(numberField(updated, 'id', 'Workflow updated product response')).toBe(created.id);
      expect(updated).toMatchObject(updatedPayload);

      const deleteResponse = await request.delete(
        apiUrl(routeWithId(Routes.DELETE_PRODUCT, created.id)),
      );
      expect(deleteResponse.status(), 'Workflow product delete should return HTTP 200.').toBe(200);
    });
  });

  test.describe.serial('User CRUD workflow', () => {
    test('POST -> PUT -> DELETE user @master @end-to-end @api', async ({ request }) => {
      const payload = RandomDataUtil.generateUserPayload();
      const created = await createUser(request, payload);
      const updatedPayload = RandomDataUtil.generateUserUpdatePayload();

      const updateResponse = await request.put(
        apiUrl(routeWithId(Routes.UPDATE_USER, created.id)),
        { data: updatedPayload },
      );
      expect(updateResponse.status(), 'Workflow user update should return HTTP 200.').toBe(200);

      const updated = asRecord(await updateResponse.json(), 'Workflow updated user response');
      expect(updated).toMatchObject(updatedPayload);

      const deleteResponse = await request.delete(
        apiUrl(routeWithId(Routes.DELETE_USER, created.id)),
      );
      expect(deleteResponse.status(), 'Workflow user delete should return HTTP 200.').toBe(200);
    });
  });

  test.describe.serial('Cart CRUD workflow', () => {
    test('POST -> PUT -> DELETE cart @master @end-to-end @api', async ({ request }) => {
      const payload = cartPayload(USER_ID);
      const created = await createCart(request, payload);
      const generatedUpdate = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
      const updatedPayload = {
        ...generatedUpdate,
        products: [
          {
            productId: PRODUCT_ID,
            quantity: payload.products[0].quantity + 1,
          },
        ],
      };

      const updateResponse = await request.put(
        apiUrl(routeWithId(Routes.UPDATE_CART, created.id)),
        { data: updatedPayload },
      );
      expect(updateResponse.status(), 'Workflow cart update should return HTTP 200.').toBe(200);

      const updated = assertCartResponse(await updateResponse.json(), 'Workflow updated cart response');
      expect(numberField(updated, 'id', 'Workflow updated cart response')).toBe(created.id);
      expect(updated).toMatchObject(updatedPayload);

      const deleteResponse = await request.delete(
        apiUrl(routeWithId(Routes.DELETE_CART, created.id)),
      );
      expect(deleteResponse.status(), 'Workflow cart delete should return HTTP 200.').toBe(200);
    });
  });
});
