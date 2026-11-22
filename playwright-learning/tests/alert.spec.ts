import { test , expect, Locator  } from "@playwright/test";

test("alert", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForLoadState("domcontentloaded");

        page.on('dialog',(dialog)=>{

            console.log(dialog.type());
            expect(dialog.type()).toContain('prompt');
            console.log(dialog.message());
            //expect(dialog.message()).toContain('I am an alert box!');
            //expect(dialog.message()).toContain('Press a button!');
            const prompt = dialog.defaultValue();
            console.log(prompt);
            expect(dialog.message()).toContain('Please enter your name:');
            // dialog.accept();
            //dialog.dismiss();
             dialog.accept('vignesh');
        });


        // const alert:Locator = page.locator('#alertBtn');
        // await alert.click();

        // const confirm:Locator = page.locator('#confirmBtn');
        // await confirm.click();
        // expect(page.locator('#demo')).toHaveText('You pressed Cancel!');

        const prompt:Locator = page.locator('#promptBtn');
        await prompt.click();
        expect(page.locator('#demo')).toHaveText('Hello vignesh! How are you today?');



})