import { test, expect } from '@playwright/test';

test("Get call API test", async ({request}) => {
const data = await request.get("https://jsonplaceholder.typicode.com/posts/1")
//console.log(data)
const datajson = await data.json()
console.log(datajson)
const statuscode = data.status() //gives status code of the response
console.log(statuscode)
const statustext = data.statusText() //gives status text of the response
console.log(statustext)
//Assertions
await expect(statuscode).toBe(200)
await expect(statustext).toBe("OK")
expect(data.ok()).toBeTruthy() //gives true if status code is 200
expect(datajson).toHaveProperty("userId", 1)

expect(datajson.body).toContain("quia")
})