import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { AccountPage } from '../../pages/AccountPage';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';

type LoginData = {
  testName: string;
  email: string;
  password: string;
  expected: 'success' | 'failure';
};

const loginData = DataProvider.readJson(
  path.resolve(__dirname, '../../testdata/opencart_logindata.json'),
) as LoginData[];

for (const [index, row] of loginData.entries()) {
  test(`${row.testName} data row ${index + 1} @master @datadriven @web`, async ({
    homePage,
    loginPage,
    accountPage,
  }) => {
    const email = row.email.trim() ? row.email : '';
    const password = row.password.trim() ? row.password : '';

    await test.step('1) Open the login page and submit this data row', async () => {
      const login = await homePage.openLoginPage();
      expect(await login.isLoginPageDisplayed()).toBeTruthy();
      await loginPage.login(email, password);
    });

    await test.step('2) Validate the result for this data row', async () => {
      if (row.expected === 'success') {
        await expect.poll(() => accountPage.isAccountDashboardDisplayed()).toBeTruthy();
      } else {
        await expect.poll(() => loginPage.isInvalidLoginWarningDisplayed()).toBeTruthy();
        expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
      }
    });

    console.log(`✅ Completed data-driven login row ${index + 1}.`);
  });
}
