import {test} from "@playwright/test"



test.beforeAll('beforeAll', async()=>{
    console.log("this is before All");
})

test.beforeEach('BeforeEach', async()=>{
    console.log("this is before each");
    
})

test.afterEach('afterEach', async()=>{
    console.log("this is after each");
})


test.afterAll('afterAll', async()=>{
    console.log("this is after All");
})


test('Test1', async () => {
    console.log("Test1");
})

test('Test2', async () => {
    console.log("Test2");
})

test('Test3', async () => {
    console.log("Test4");
})

test('Test4', async () => {
    console.log("Tset3");
})
    
