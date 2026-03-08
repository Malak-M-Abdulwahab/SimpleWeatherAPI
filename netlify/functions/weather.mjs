export default async (req) => {
  const url = new URL(req.url);
  const country = url.searchParams.get("country");

  if (!country) {
    return new Response(JSON.stringify({ error: "Country parameter is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const APIKEYGEOCODE = process.env.APIKEYGEOCODE;
  const APIKEYWEATHER = process.env.APIKEYWEATHER;

  try {
    // Geocode request
    const geocodeUrl = `https://geocode.maps.co/search?country=${encodeURIComponent(country)}&api_key=${APIKEYGEOCODE}`;
    const geocodeRes = await fetch(geocodeUrl);
    const geocodeData = await geocodeRes.json();

    if (!geocodeData || geocodeData.length === 0) {
      return new Response(JSON.stringify({ error: "Search invalid" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    const geocode = {
      latitude: geocodeData[0].lat,
      longitude: geocodeData[0].lon,
    };

    // Weather/forecast request
    const weatherUrl = `http://api.weatherapi.com/v1/current.json?key=${APIKEYWEATHER}&q=${encodeURIComponent(country)}&aqi=no`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    if (weatherData.error) {
      return new Response(JSON.stringify({ error: weatherData.error.message }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    const forecast = {
      temperature: weatherData.current.temp_c,
    };

    return new Response(JSON.stringify({ forecast, geocode, country }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch weather data" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};

export const config = {
  path: "/weather",
};
