import { test, expect } from '@playwright/test'
import {getToken} from '../../Utils/authhelper.js'
import {getBookingID} from '../../Utils/authhelper.js'
test("Put call", async ({ request }) => {
    const token =await getToken(request)
    const bookingId =await getBookingID(request)
    })