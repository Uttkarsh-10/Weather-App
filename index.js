const apikey = "7a1dad9372fdd8ebec8c97e151110953";

const weatherdataEl = document.getElementById("Weather-data");
const CityInputEl = document.getElementById("city-input");
const formEl = document.querySelector("form");

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const cityValue = CityInputEl.value.trim();
  if (cityValue) {
    getWeatherdata(cityValue);
  }
});

async function getWeatherdata(cityValue) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log(data);

    
    const Temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    const details= [
        `Feels like:${Math.round(data.main.feels_like)}°C`,
        `humidity:${data.main.humidity}%`,
        `Wind speed:${data.wind.speed} m/s`,
    ]

    weatherdataEl.querySelector(".icon").innerHTML = `<img src = "https://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`;
    weatherdataEl.querySelector(".temperature").textContent = `${Temperature}°C `;
    weatherdataEl.querySelector(".description").textContent = description;
    weatherdataEl.querySelector(".details").innerHTML = details.map((detail)=> `<div> ${detail} </div>`).join("");
    
  
  } catch (error) {
     weatherdataEl.querySelector(".icon").innerHTML = "";
    weatherdataEl.querySelector(".temperature").textContent = "";
    weatherdataEl.querySelector(".description").textContent = "An error occured , Kindly try again ";
    weatherdataEl.querySelector(".details").innerHTML = "";
    
  }
}

