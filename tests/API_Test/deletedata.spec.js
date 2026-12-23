import {getToken} from '../../Utils/authhelper.js'
import {test, expect} from '@playwright/test'
import {getBookingID} from '../../Utils/authhelper.js'
test("Delete call", async ({ request }) => {
const bookingID = await getBookingID(request)
const token = await getToken(request)
})
