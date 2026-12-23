import { test, expect } from '@playwright/test'
export async function getToken(request) {
    const authdata = {
        "username": "admin",
        "password": "password123"
    }
    const data = await request.post("https://restful-booker.herokuapp.com/auth",
        { headers: { "Content-Type": "application/json" }, data: authdata })
    const datajson = await data.json()
    console.log(datajson)
    await expect(datajson.token).not.toBeNull()
    return datajson.token
}
export async function getBookingID(request){
    const token = await getToken(request)
    const updatedata = {
        "firstname": "James",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }
    const data = await request.post("https://restful-booker.herokuapp.com/booking",
        {
            headers:{
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Cookie": `token=${token}`
            },data: updatedata })
            const datajson = await data.json()
            console.log(datajson)
            return datajson.bookingid
           
}
export async function createBookingID(request){
    const bookingData = {

        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }
    const data1 = await request.post("https://restful-booker.herokuapp.com/booking",
        { headers: { "Content-Type": "application/json" }, data: bookingData })
    const datajson1 = await data1.json()
    console.log(datajson1)
    expect(datajson1.token).not.toBeNull()
    expect(datajson1.bookingid).not.toBeNull()
    expect(datajson1.booking.firstname).toBe(bookingData.firstname)
    expect(datajson1.booking.lastname).toBe(bookingData.lastname)
    expect(datajson1.booking.totalprice).toBe(bookingData.totalprice)
    return datajson1.bookingid
}
export async function patch(request){
    const partialUpdateData = {
        "firstname": "James",
        "lastname": "Brown"
    }
    const data = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Cookie": `token=${token}`
        }, data: partialUpdateData
    })
    const datajson = await data.json()
    console.log(datajson)
}
export async function deleteBooking(request){
    const response = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
    {headers: { "Content-Type": "application/json","Cookie": `token=${token}`}})
    const responseJson = await response.text()//to convert the response to json format
    console.log(responseJson)
}