const apiKey = "3d68d52c0cc393689e346570d5f04b63";
const $ = id => document.getElementById(id);

let lastCity = "";

const apiUrl = city =>
   `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

async function fetchWeather(city) {
  try {
    const res = await fetch(apiUrl(city));
    if (!res.ok) throw new Error();
    return res.json();
  } catch {
    alert("City not found or error fetching data.");
    return null;
  }
}

async function getWeather() {
  const city = $("cityInput").value.trim();
  if (!city) return alert("Enter a city!");

  lastCity = city;  

  const data = await fetchWeather(city);
  if (!data) return;

  displayWeather(data);
  $("saveBtn").classList.remove("hidden");
  
}

function displayWeather({ name, main, weather }) {
  $("weatherResult").innerHTML = `
    <h3>${name}</h3>
    <p><strong>Temperature:</strong> ${main.temp}°C</p>
    <p><strong>Humidity:</strong> ${main.humidity}%</p>
    <p><strong>Condition:</strong> ${weather[0].description}</p>
  `;
  $("weatherResult").classList.remove("hidden");
}

function saveCity() {
  const city = $("cityInput").value.trim();
  if (!city) return;

  const saved = JSON.parse(localStorage.getItem("cities") || "[]");
  if (!saved.includes(city)) {
    localStorage.setItem("cities", JSON.stringify([...saved, city]));
    loadSavedCities();
  }
}



function loadSavedCities() {
  const saved = JSON.parse(localStorage.getItem("cities") || "[]");
  $("savedCities").innerHTML = saved.map(c => `<li>${c}</li>`).join("");
}

async function compareWeather() {
  const c1 = $("city1").value.trim();
  const c2 = $("city2").value.trim();
  if (!c1 || !c2) return alert("Enter both cities!");

  const [w1, w2] = await Promise.all([fetchWeather(c1), fetchWeather(c2)]);
  if (!w1 || !w2) return;

  const card = w => `
    <div class="compare-card">
      <h4>${w.name}</h4>
      <p>Temp: ${w.main.temp}°C</p>
      <p>Humidity: ${w.main.humidity}%</p>
      <p>${w.weather[0].description}</p>
    </div>`;

  $("compareResult").innerHTML = card(w1) + card(w2);
}

// Load saved cities when page loads
document.addEventListener("DOMContentLoaded", loadSavedCities);
