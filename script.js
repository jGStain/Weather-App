const searchEl = document.getElementById("search");
const inputEl = document.getElementById("input");
const inputBtn = document.getElementById("input-btn");
const weatherEl = document.getElementById("weather-container");
const forecastEl = document.getElementById("forecast-container");
const cityContainerEl = document.getElementById("city-container");
const tempContainerEl = document.getElementById("temp-container");
const tempEl = document.getElementById("temp");
const statContainerEl = document.getElementById("stats-container");
const forecastContainerEl = document.getElementById("forecast-container");



searchEl.addEventListener("submit", async function(e) {
    // Clear seacrh
    e.preventDefault();

    // Searching a city
    const city = inputEl.value;
    console.log(city);

    const url = `https://api.weatherapi.com/v1/forecast.json?key=6c8a56c919e64c06ae8165657260207&q=${city}&days=5`;

    console.log(url);

    // Fetching the data
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    // Displaying city name
    cityContainerEl.innerHTML = '';

    const cityNameEl = document.createElement("h2");
    cityNameEl.classList.add("city-name");
    cityNameEl.textContent = data.location.name;

    cityContainerEl.appendChild(cityNameEl);

    // Displaying the date
    const localTime = data.location.localtime;
    const todaysDate = new Date(localTime);

    const options = {
        weekday: "long",
        day: "numeric",
        month: "long"
    };

    const formattedDate = todaysDate.toLocaleDateString("en-GB", options);

    const dateEl = document.createElement("p");
    dateEl.classList.add("date");
    dateEl.textContent = formattedDate;
    cityContainerEl.appendChild(dateEl);

    // Displayiong the temp data

    tempContainerEl.innerHTML = '';

    const iconUrl = data.current.condition.icon;

    const icon = `https:${iconUrl}`;

    console.log(icon);

    const iconImg = document.createElement("img");
    iconImg.classList.add("weather-icon");
    iconImg.src = icon;

    tempContainerEl.appendChild(iconImg)

    const tempEl = document.createElement("div");
    tempEl.classList.add("temp");

    tempContainerEl.appendChild(tempEl);


    const tempUrl = data.current.temp_c;

    const temp = `${tempUrl}°`;

    const displayTemp = document.createElement("h2");
    displayTemp.classList.add("temperature");
    displayTemp.textContent = temp;

    tempEl.appendChild(displayTemp);

    const conditionUrl = data.current.condition.text;

    const condition = `${conditionUrl}`;

    const displayCondition = document.createElement("p");
    displayCondition.classList.add("condition");
    displayCondition.textContent = condition;
 
    tempEl.appendChild(displayCondition);

    // Displayind Stats

    statContainerEl.innerHTML = '';

    const precipUrl = data.current.precip_mm;
    const windUrl = data.current.wind_mph;
    const humidUrl = data.current.humidity;

    const precip = `${precipUrl}mm`;
    const wind = `${windUrl}mph`;
    const humid = `${humidUrl}%`;
    
    const createStat = (icon, value, label) => {
        const stat = document.createElement("div");
        stat.classList.add("stat");
        statContainerEl.appendChild(stat);

        const iconEl = document.createElement("p");
        iconEl.classList.add("icon");
        iconEl.textContent = icon;
        stat.appendChild(iconEl);

        const valueEl = document.createElement("p");
        valueEl.classList.add("value");
        valueEl.textContent = value;
        stat.appendChild(valueEl);

        const labelEl = document.createElement("p");
        labelEl.classList.add("label");
        labelEl.textContent = label;
        stat.appendChild(labelEl);
    };

    createStat("☂️", precip, "Rain Fall");
    createStat("🌪️", wind, "Wind");
    createStat("💧", humid, "Humidity");

    // Display 5 day Forecast

    forecastContainerEl.innerHTML = "";

    const forecastDays = data.forecast.forecastday;

    const createForecastCard = (forecast, index) => {
        const forecastCard = document.createElement("div");
        forecastCard.classList.add("forecast-card");
        forecastContainerEl.appendChild(forecastCard);

        const forecastDate = forecast.date;
        const forecastIcon = forecast.day.condition.icon;
        const maxTemp = forecast.day.maxtemp_c;
        const minTemp = forecast.day.mintemp_c;

        const forecastDateObject = new Date(forecastDate);

        const forecastDayOptions = {
            weekday: "long"
        };

        const formattedForecastDate = forecastDateObject.toLocaleDateString("en-GB", forecastDayOptions);

        const forecastDateEl = document.createElement("p");
        forecastDateEl.classList.add("day", "text");
        if (index === 0) {
            forecastDateEl.textContent = "Today"
        } else {
            forecastDateEl.textContent = formattedForecastDate;
        };
        forecastCard.appendChild(forecastDateEl);

        const forecastIconEl = document.createElement("img");
        forecastIconEl.classList.add("forecast-icon");
        forecastIconEl.src = `https:${forecastIcon}`;
        forecastCard.appendChild(forecastIconEl);

        const forecastTempHighEl = document.createElement("p");
        forecastTempHighEl.classList.add("temp-high", "text");
        forecastTempHighEl.textContent = `${Math.round(maxTemp)}°`;
        forecastCard.appendChild(forecastTempHighEl);

        const forecastTempLowEl = document.createElement("p");
        forecastTempLowEl.classList.add("temp-low", "text");
        forecastTempLowEl.textContent = `${Math.round(minTemp)}°`;
        forecastCard.appendChild(forecastTempLowEl);
    };

    forecastDays.forEach((forecast, index) => {
        createForecastCard(forecast, index);
    });

});

