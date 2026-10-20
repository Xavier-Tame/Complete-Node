const geocode = async (location) => {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1&language=en&format=json`

    const response = await fetch(url)
    const data = await response.json()

    const { latitude, longitude } = data.results[0]
    return { latitude, longitude }
}

const weather = async (latitude, longitude) => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`

    const response = await fetch(url)
    const data = await response.json()
    return data
}

// geocode("Cape Town")
//     .then(location => weather(location.latitude, location.longitude))
//     .then(data => console.log(data))
//     .catch(error => console.error('Something went wrong: ', error))

const getWeatherForAddress = async (address) => {
    const location = await geocode(address)
    const data = await weather(location.latitude, location.longitude)
    return data
}

export { getWeatherForAddress }

// getWeatherForAddress("Cape Town")
//     .then(data => console.log(data))
//     .catch(error => console.error('Something went wrong: ', error))

// weather(52.52, 13.41)
//     .then(data => console.log(data))
//     .catch(error => console.error('Something went wrong: ', error))