const request = require("request")

const forecast = (address, callback) => {
    const APIKEYWEATHER = process.env.APIKEYWEATHER || "##############" // Set APIKEYWEATHER env variable
    const urlWeather = `http://api.weatherapi.com/v1/current.json?key=${APIKEYWEATHER}&q=${address}&aqi=no`

    request({url: urlWeather, json: true}, (error, response) => {
        if(error){
            callback("URL does not exist", undefined)
            return
        }
        else if(response.body.error){
            callback(response.body.error.message, undefined)
        }
        else if(!response.body){
            callback("Search invalid", undefined)
        }
        else{
            callback(undefined, {
                temperature: response.body.current.temp_c
            })
        }
    })
}

module.exports = {forecast}