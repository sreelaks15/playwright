import {test,expect} from "@playwright/test"

test.beforeAll("test 1",async()=>{
    console.log("Test 1 is running")
    console.log("beforeAll runs before all test cases")// will work one time before all testcases eg: login
})
test.afterAll("test 2",async()=>{
    console.log("Test 2 is running")
    console.log("afterAll runs after all testcases") // will work one time after all testcase eg:logout
})
test.afterEach("test 3",async()=>{
    console.log("Test 3 is running")
    console.log("afterEach runs after every testcase in a file") // eg: screenshot - take ss after each step
})
test.beforeEach("test 4",async()=>{
    console.log("Test 4 is running")
    console.log("beforeEach runs before every testcase in a file") //if every time going to fresh page, to check previous data - eg storage check  
})
test("test 5",async({page})=>{
    console.log("Test 5 is running")
})
test("TC 6",async({page})=>{
    console.log("Normal TC 6 is running")
})
test("TC 7",async({page})=>{
    console.log("Normal TC 7 is running")
})
test("TC 8",async({page})=>{
    console.log("Normal TC 8 is running")
})

