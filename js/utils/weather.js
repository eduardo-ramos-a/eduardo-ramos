let city = "Orense";
const API_KEY = "8a0ed7e3ed194b49bb6120859261212";
const API_URL = "https://api.weatherapi.com/v1/current.json";

async function getWeather(city) {
  const weatherDisplay = document.querySelector(".weather");

  if (!weatherDisplay) return;

  navigator.geolocation.getCurrentPosition(async (position) => {
    try {
      const { latitude, longitude } = position.coords;
      console.log(latitude, longitude);

      const response = await fetch(
        `${API_URL}?key=${API_KEY}&q=${latitude},${longitude}`,
      );

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      console.log(data);

      let city = data.location.name;
      const currentTemp = Math.floor(data.current.temp_c);
      const condition = data.current.condition.text;
      const icon = data.current.condition.icon;

      if (city === "Orense" || "Oranse") {
        city = "Ourense";
      }

      weatherDisplay.innerHTML = `
      <div class="weather-widget">
        <div class="weather-top">
            <img src="${icon}" alt="${condition}" class="weather-icon" />
            <span class="weather-temp">${currentTemp}</span>
        </div>
        <span class="weather-city">${city}</span>
     </div>
      `;
    } catch (error) {
      console.log("Error al obtener datos del clima", error);
    }
  });

  try {
    console.log(weather);
    currentWeather(weather);
  } catch (error) {}
}

export default getWeather;

// current.temp_c // current.condition.icon
// location.name
