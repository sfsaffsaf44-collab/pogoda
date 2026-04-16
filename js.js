const APIKEY = "29dea35d4b4d0bef182ee205365b383a"

let api = `https://api.openweathermap.org/data/2.5/weather?q=Rivne&appid=${APIKEY}&units=metric&lang=uk`


const mainTemp = document.querySelector("#main-temp")
const mainHumidity = document.querySelector("#humidity")
const windSpeed = document.querySelector("#wind-speed")


async function sendRequest() {
    const response = await fetch(api)
    const data = await response.json()


    console.log(data);
    


    mainTemp.innerHTML = `${Math.round(data.main.temp)} °C`
    mainHumidity.innerHTML = `${data.main.humidity} %`
    windSpeed.innerHTML = `${data.wind.speed} km/h`

    let sunsetUnix = data.sys.sunset
    let sunsetTime = new Date (sunsetUnix * 1000)
    console.log(sunsetTime.toLocaleTimeString());
        console.log(sunsetTime.toLocaleDateString());

}


sendRequest()