import { expect, test } from "@playwright/test";

test("Test 1", async ({ page }) => {
    test.fail()
    await expect(1).toBe(2) //already given to mark this test as failed so thats why after marking it as failed this its showing as passed as shows "shows "Expected to fail, but passed."// if "expect(1).toBe(2)" is given then test will get passed 
    console.log("Test 1 is running")
})
test("Test 2", async ({ page }) => {
test.slow()
    console.log("Test 2 is running")
})
test.skip("Test 3", async ({ page }) => {
    console.log("Test 3 is running")
})
test.fixme("Test 4", async ({ page }) => {
    console.log("Test 4 is running")
})

//only - run only that test and skip all other tests
//skip - skip that test and run all other tests
//fixme - skip that test temporarily as there is some bug found so that we can fix it later and run all other tests. After fixing the bug we can remove fixme and run that test again
//slow - run that test slowly and run all other tests normally. takes triple the time
//fail - if we want to fail a particular test 