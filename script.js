const API_KEY = "1a9c9add3336914af4d2a9ff472d646b";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");

async function getWeather(city){

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    error.textContent = "";

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.textContent = data.name;

        temperature.textContent =
        `${Math.round(data.main.temp)}°`;

        humidity.textContent =
        `${data.main.humidity}%`;

        wind.textContent =
        `${data.wind.speed} m/s`;

        feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

        pressure.textContent =
        `${data.main.pressure} hPa`;

        condition.textContent =
        data.weather[0].description;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        weatherCard.classList.remove("hidden");

    }
    catch(err){

        error.textContent = err.message;

    }
    finally{

        loading.classList.add("hidden");
    }
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === ""){
        error.textContent = "Please enter a city";
        return;
    }

    getWeather(city);

});

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){
        searchBtn.click();
    }

});

getWeather("Madurai");