import { test, expect } from '@playwright/test';
import fs from 'fs';
import * as XLSX from 'xlsx';


const excelPath = "Data/data.xlsx";
const workbook = XLSX.readFile(excelPath);
const sheetN = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetN];

const loginTestData:any = XLSX.utils.sheet_to_json(worksheet)
console.log(loginTestData);


test.describe('logintest',  () => {

    for (const {email, password, validity} of loginTestData) {

        test(`Login test ${email} - ${password}`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');

            // Fill login form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator("input[value='Log in']").click();

            if (validity.toLowerCase() === 'valid') {

                // Assert logout link is visible
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });

            } else {

                // Assert error message is visible
                const errorMessage = page.locator('.validation-summary-errors');
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                // Assert user is still on login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }
        });
    }

})