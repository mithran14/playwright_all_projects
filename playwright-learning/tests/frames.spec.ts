import { test, expect, Locator } from "@playwright/test";

test("learn dynamic table", async ({page}) => {
    test.setTimeout(15000)

    await page.goto("https://ui.vision/demo/webtest/frames/");
    await page.waitForLoadState("domcontentloaded");


    // const frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
    // await frame1?.locator("[name='mytext1']").fill('mari');
    // await page.waitForTimeout(2000)

    //     if (frame1){
    //         const frameFirst:Locator  = frame1.locator("[name='mytext1']");
    //         await frameFirst.fill('vicky')
    //     }

    // await page.waitForTimeout(2000)


    // const frame2 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2'})
    // await frame2?.locator("[name='mytext2']").fill('mari');
    // await page.waitForTimeout(2000)

    //     if (frame2){
    //         const framess:Locator  = frame2.locator("[name='mytext2']");
    //         await framess.fill('Aadhiran')
    //     }

    // await page.waitForTimeout(1000)


    // const frame3 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'})
    // await frame3?.locator("[name='mytext3']").fill('mari');
    // await page.waitForTimeout(2000)

    //     if (frame3){
    //         const frame3s:Locator  = frame3.locator("[name='mytext3']");
    //         await frame3s.fill('ADITI')
    //         const Chframes=frame3.childFrames()
    //         const frameLength:Number = Chframes.length;
    //         console.log(frameLength);
            
    //         const radio = Chframes[0].getByRole('radio',{name:'Hi, I am the UI.Vision IDE'})
    //         await radio.click();
    //     }

    // await page.waitForTimeout(2000)


    // const frame4 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_4'})
    // await frame4?.locator("[name='mytext4']").fill('mari');
    // await page.waitForTimeout(2000)

    //     if (frame4){
    //         const frame4s:Locator  = frame4.locator("[name='mytext4']");
    //         await frame4s.fill('Uma')
    //     }

    // await page.waitForTimeout(2000)

    const frame5 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_5'})
    await frame5?.locator("[name='mytext5']").fill('mari');
    await page.waitForTimeout(2000)

        if (frame5){
            const frame5s:Locator  = frame5.locator("[name='mytext5']");
            await frame5s.fill('MARIumaAADHIRANaditi')
        }

    await page.waitForTimeout(2000)
    

    const frame3 = page.frameLocator('frame[src="frame_3.html"]');

    await frame3.locator("[name='mytext3']").fill('MARIumaAADHIRANaditi');
    await page.waitForTimeout(1000)
    const nestedFrame = frame3.frameLocator("iframe");
    await nestedFrame.getByRole('radio',{name:'I am a human'}).click();
    await page.waitForTimeout(1000)



    // const framev = page.frameLocator('iframe[src="frame_3.html"]');

    // const textbox = framev.locator("[name='mytext3']");
    // await textbox.fill("AADHIRANaditi");

    // Access the nested iframe
    // const nestedFrame = frame3.frameLocator('iframe');









})
