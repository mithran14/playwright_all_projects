import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Product search returns the matching product @master @sanity @web', async ({ homePage }) => {
  const { productName } = Helper.getProductDetails();

  await test.step('1) Search for the known product', async () => {
    const resultsPage = await homePage.searchProduct(productName);
    await expect.poll(() => resultsPage.isSearchResultsDisplayed()).toBeTruthy();
    await expect.poll(() => resultsPage.isProductDisplayed(productName)).toBeTruthy();
  });

  console.log('✅ Product search completed successfully.');
});

test('Customer adds the requested product quantity to the cart @master @sanity @web', async ({
  homePage,
}) => {
  test.setTimeout(90_000);
  const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

  await test.step('1) Search for the known product and open its details', async () => {
    const resultsPage = await homePage.searchProduct(productName);
    await expect.poll(() => resultsPage.isProductDisplayed(productName)).toBeTruthy();
    const productPage = await resultsPage.openProduct(productName);
    await expect.poll(() => productPage.isProductDetailsDisplayed(productName)).toBeTruthy();
    expect(await productPage.getPrice()).toBe(totalPrice);
    await productPage.addToCart(Number(productQuantity));
  });

  await test.step('2) Verify the cart contains the requested product', async () => {
    await expect
      .poll(() => homePage.getCartSummary(), { timeout: 45_000 })
      .toContain('1 item(s)');
    const cartPage = await homePage.openShoppingCart();
    await expect.poll(() => cartPage.isProductInCart(productName)).toBeTruthy();
    expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
  });

  console.log('✅ Product was added to the cart successfully.');
});
