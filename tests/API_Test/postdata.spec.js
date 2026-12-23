import { test, expect } from '@playwright/test';
import {getBookingID, getToken} from '../../Utils/authhelper.js'
test("Post data API test", async ({ request }) => {
    const token =await getToken(request)
    const bookingId =await getBookingID(request)
})


