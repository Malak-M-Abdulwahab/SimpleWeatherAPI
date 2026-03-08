const Forecast = require("./tools/forecast")
const Geocode = require("./tools/geocode")
const express = require("express")

const app = express()
const port = process.env.port || 3000

const path = require("path")
const myPath = path.join(__dirname, "../public")
app.use(express.static(myPath))

app.get("/weather", (req, res) => {
    if(req.query.country){
        Geocode.geocode(req.query.country, (error, geoCodeData) => {
            if(error){
                return res.send({error})
            }

            Forecast.forecast(req.query.country, (error, foreCastData) => {
                if(error){
                    return res.send({error})
                }

                res.send({
                    forecast: foreCastData,
                    geocode: geoCodeData,
                    country: req.query.country
                })
            })
        })
    }
})

app.listen(port, () => {
    console.log("App Running on port: " + port)
})