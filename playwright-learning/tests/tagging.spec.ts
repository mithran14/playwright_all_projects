import {test, expect} from "@playwright/test"
// //
// (?=.*@smoke)
// (?=.*@regression)
// (?=.*@smoke)(?=.*@regression)//and
//--grep "@smoke|@regression"  or
//--grep-invert "@smoke"  not smoke
//--grep "@smoke" --grep-invert "@regression"

test('Open app',{tag:'@sanity'}, async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    console.log("sanity Application launched");
})

test('Open app1',{tag:'@regression'}, async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    console.log("regression Application launched");
})


test('Open app3',{tag:'@smoke'}, async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    console.log("smoke Application launched");
})

test('Open app2',{tag:['@smoke','@regression']}, async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    console.log("smoke reg Application launched");
})