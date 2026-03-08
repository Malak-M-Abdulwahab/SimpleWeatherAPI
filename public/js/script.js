const input = document.querySelector(".weatherInput")
const submit = document.querySelector(".getWeather")
const loading = document.querySelector(".weatherLoading")

const locationBox = document.querySelector(".weatherLocation")
const locationText = document.querySelector(".weatherLocation p")

const temperatureBox = document.querySelector(".weatherTemperature")
const temperatureText = document.querySelector(".weatherTemperature p")

const latitudeBox = document.querySelector(".weatherLatitude")
const latitudeText = document.querySelector(".weatherLatitude p")

const longitudeBox = document.querySelector(".weatherLongitude")
const longitudeText = document.querySelector(".weatherLongitude p")

const errorBox = document.querySelector(".weatherError")
const errorText = document.querySelector(".weatherError p")

submit.addEventListener("click", (e) => {
    e.preventDefault()
    const country = input.value
    getData(country)
    console.log(data)
})

const getData = async (country) => {
    try{
        const url = `http://localhost:3000/weather?country=${country}`
        const res = await fetch(url)
        const parsed = await res.json()

        submit.style.display = "none"
        loading.style.display = "flex"

        setTimeout(() => {
            submit.style.display = "block"
            loading.style.display = "none"

            if(parsed.error){
                errorText.textContent = "ERROR: " + parsed.error
                locationText.textContent = ""
                temperatureText.textContent = ""
                latitudeText.textContent = ""
                longitudeText.textContent = ""

                errorBox.style.display = "flex"
                locationBox.style.display = "none"
                temperatureBox.style.display = "none"
                latitudeBox.style.display = "none"
                longitudeBox.style.display = "none"
            }
            else{
                errorText.textContent = ""
                locationText.textContent = "Country: " + country
                temperatureText.textContent = "Temperature: " + parsed.forecast.temperature
                latitudeText.textContent = "Latitude: " + parsed.geocode.latitude
                longitudeText.textContent = "Longitude: " + parsed.geocode.longitude

                errorBox.style.display = "none"
                locationBox.style.display = "flex"
                temperatureBox.style.display = "flex"
                latitudeBox.style.display = "flex"
                longitudeBox.style.display = "flex"
            }
        }, 1500);
    }  
    catch{
        alert("Error connecting to server")
    }
}