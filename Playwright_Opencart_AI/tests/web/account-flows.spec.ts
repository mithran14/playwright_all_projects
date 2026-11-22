import { test, expect } from '../../fixtures/pageFixtures';
import { AccountPage } from '../../pages/AccountPage';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { LogoutPage } from '../../pages/LogoutPage';
import { RegisterPage } from '../../pages/RegisterPage';
import { ProductSearchPage } from '../../pages/ProductSearchPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('Customer registration succeeds @master @sanity @regression @web', async ({
  homePage,
  registerPage,
  accountPage,
}) => {
  test.setTimeout(90_000);
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = `${RandomDataUtil.getUsername()}-${Date.now()}@example.com`;
  const password = RandomDataUtil.getPassword();

  await test.step('1) Open the registration page', async () => {
    const registrationPage = await homePage.openRegisterPage();
    expect(await registrationPage.isRegisterPageDisplayed()).toBeTruthy();
  });

  await test.step('2) Submit unique customer details', async () => {
    await registerPage.completeRegistration(firstName, lastName, email, password);
    await expect
      .poll(() => registerPage.isAccountCreatedConfirmationDisplayed(), { timeout: 45_000 })
      .toBeTruthy();
  });

  await test.step('3) Open the new account dashboard', async () => {
    const account = await registerPage.continueToAccountPage();
    await expect.poll(() => account.isAccountDashboardDisplayed()).toBeTruthy();
    expect(await accountPage.isLogoutOptionVisible()).toBeTruthy();
  });

  console.log('✅ Customer registration completed successfully.');
});

test('Customer login succeeds @master @sanity @web', async ({
  homePage,
  loginPage,
  accountPage,
}) => {
  const email = process.env.APP_EMAIL ?? '';
  const password = process.env.APP_PASSWORD ?? '';
  expect(email, 'APP_EMAIL must be configured.').toBeTruthy();
  expect(password, 'APP_PASSWORD must be configured.').toBeTruthy();

  await test.step('1) Open the login page', async () => {
    const login = await homePage.openLoginPage();
    expect(await login.isLoginPageDisplayed()).toBeTruthy();
  });

  await test.step('2) Authenticate with configured customer credentials', async () => {
    await loginPage.login(email, password);
    await expect.poll(() => accountPage.isAccountDashboardDisplayed()).toBeTruthy();
  });

  console.log('✅ Customer login completed successfully.');
});

test('Invalid customer login is rejected @master @sanity @web', async ({
  homePage,
  loginPage,
}) => {
  await test.step('1) Open the login page', async () => {
    const login = await homePage.openLoginPage();
    expect(await login.isLoginPageDisplayed()).toBeTruthy();
  });

  await test.step('2) Submit invalid credentials', async () => {
    await loginPage.login(RandomDataUtil.getEmail(), RandomDataUtil.getPassword());
    await expect.poll(() => loginPage.isInvalidLoginWarningDisplayed()).toBeTruthy();
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  });

  console.log('✅ Invalid customer login was rejected.');
});

test('Customer can log out @master @sanity @web', async ({
  homePage,
  loginPage,
  accountPage,
}) => {
  const email = process.env.APP_EMAIL ?? '';
  const password = process.env.APP_PASSWORD ?? '';
  expect(email, 'APP_EMAIL must be configured.').toBeTruthy();
  expect(password, 'APP_PASSWORD must be configured.').toBeTruthy();

  let logoutPage: LogoutPage;
  let returnedHomePage: HomePage;

  await test.step('1) Log in with configured customer credentials', async () => {
    await homePage.openLoginPage();
    await loginPage.login(email, password);
    await expect.poll(() => accountPage.isAccountDashboardDisplayed()).toBeTruthy();
  });

  await test.step('2) Log out from the account area', async () => {
    logoutPage = await accountPage.openLogoutPage();
    await expect.poll(() => logoutPage.isLogoutConfirmationDisplayed()).toBeTruthy();
  });

  await test.step('3) Continue to the store as a logged-out customer', async () => {
    returnedHomePage = await logoutPage.continueToHomePage();
    await returnedHomePage.openAccountMenu();
    expect(await returnedHomePage.isLoginOptionVisible()).toBeTruthy();
  });

  console.log('✅ Customer logout completed successfully.');
});

test('Customer completes an end-to-end shopping journey @master @regression @end-to-end @web', async ({
  homePage,
  registerPage,
  loginPage,
  accountPage,
}) => {
  test.setTimeout(240_000);
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = `${RandomDataUtil.getUsername()}-${Date.now()}@example.com`;
  const password = RandomDataUtil.getPassword();
  const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
  let registeredAccount: AccountPage;
  let logoutPage: LogoutPage;
  let returnedHomePage: HomePage;
  let login: LoginPage;
  let searchResults: ProductSearchPage;
  let product: ProductPage;
  let cart: CartPage;

  await test.step('1) Register a new customer', async () => {
    await homePage.openRegisterPage();
    await registerPage.completeRegistration(firstName, lastName, email, password);
    await expect
      .poll(() => registerPage.isAccountCreatedConfirmationDisplayed(), { timeout: 45_000 })
      .toBeTruthy();
    registeredAccount = await registerPage.continueToAccountPage();
    await expect.poll(() => registeredAccount.isAccountDashboardDisplayed()).toBeTruthy();
  });

  await test.step('2) Log out and sign in with the new account', async () => {
    logoutPage = await registeredAccount.openLogoutPage();
    await expect.poll(() => logoutPage.isLogoutConfirmationDisplayed()).toBeTruthy();
    returnedHomePage = await logoutPage.continueToHomePage();
    login = await returnedHomePage.openLoginPage();
    await login.login(email, password);
    await expect
      .poll(() => accountPage.isAccountDashboardDisplayed(), { timeout: 45_000 })
      .toBeTruthy();
  });

  await test.step('3) Search and add the known product', async () => {
    searchResults = await homePage.searchProduct(productName);
    expect(await searchResults.isProductDisplayed(productName)).toBeTruthy();
    product = await searchResults.openProduct(productName);
    expect(await product.isProductDetailsDisplayed(productName)).toBeTruthy();
    expect(await product.getPrice()).toBe(totalPrice);
    await product.addToCart(Number(productQuantity));
  });

  await test.step('4) Verify product, quantity, and cart total', async () => {
    await expect
      .poll(() => homePage.getCartSummary(), { timeout: 45_000 })
      .toContain('1 item(s)');
    cart = await homePage.openShoppingCart();
    expect(await cart.isProductInCart(productName)).toBeTruthy();
    expect(await cart.getProductQuantity(productName)).toBe(productQuantity);
    expect(await cart.getProductUnitPrice(productName)).toBe(totalPrice);
    expect(await cart.getCartTotal()).toBe(totalPrice);
  });

  console.log('✅ End-to-end customer shopping journey completed successfully.');
});
