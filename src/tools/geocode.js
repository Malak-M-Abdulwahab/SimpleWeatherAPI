const request = require("request")

const geocode = (address, callback) => {
    const APIKEYGEOCODE = process.env.APIKEYGEOCODE || "#############" // Set APIKEYGEOCODE env variable
    const urlGeocode = `https://geocode.maps.co/search?country=${address}&api_key=${APIKEYGEOCODE}`

    request({url: urlGeocode, json: true}, (error, response) => {
        if(error){
            callback("URL does not exist", undefined)
            return
        }
        else if(response.body.length == 0){
            callback("Search invalid", undefined)
        }
        else{
            callback(undefined, {
                latitude: response.body[0].lat,
                longitude: response.body[0].lon
            })
        }
    })
}

module.exports = {geocode}