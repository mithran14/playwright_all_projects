import {test} from "@playwright/test"


test.describe('Group1',async () => {

    test('Test1', async () => {
        console.log("Test1");
    })

    test('Test2', async () => {
        console.log("Test2");
    })
})




test.describe('Group2',async () => {

    test('Test3', async () => {
        console.log("Test4");
    })

    test('Test4', async () => {
        console.log("Tset3");
    })
    
})