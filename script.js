const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const API_URL = 'https://api.open-meteo.com/v1/forecast';
const $ = (selector) => document.querySelector(selector);

const form = $('.search');
const statusText = $('.status');
const results = $('.results');
const unitBtn = $('.unit-btn');
const themeSelect = $('#themeSelect');
let unit = load('atmos-unit') || 'celsius';
let place = load('atmos-place');
let requestId = 0;

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be unavailable */ }
}
function describe(code) {
  if (code === 0) return 'Clear sky';
  if ([1, 2].includes(code)) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 66, 67].includes(code)) return 'Rain';
  if ([71, 73, 75, 77].includes(code)) return 'Snow';
  if ([80, 81, 82].includes(code)) return 'Rain showers';
  if ([85, 86].includes(code)) return 'Snow showers';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Weather conditions';
}
function iconFor(code, isDay = true) {
  if (code === 0) return isDay ? '☀️' : '🌙';
  if ([1, 2].includes(code)) return isDay ? '🌤️' : '☁️';
  if (code === 3) return '☁️';
  if ([45, 48].includes(code)) return '🌫️';
  if ([51, 53, 55, 56, 57].includes(code)) return '🌦️';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return '🌧️';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️';
  return '⛈️';
}
async function getJSON(url, params) {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`);
  if (!response.ok) throw new Error('The weather service is unavailable. Please try again.');
  return response.json();
}
async function findCity(name) {
  const data = await getJSON(GEO_URL, { name, count: 1, language: 'en', format: 'json' });
  const match = data.results?.[0];
  if (!match) throw new Error(`We couldn’t find “${name}”. Try another city.`);
  return { name: [match.name, match.admin1, match.country].filter((v, i, a) => v && a.indexOf(v) === i).join(', '), lat: match.latitude, lon: match.longitude, timezone: match.timezone };
}
function getForecast({ lat, lon }) {
  return getJSON(API_URL, {
    latitude: lat, longitude: lon,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day',
    hourly: 'temperature_2m,weather_code,precipitation_probability',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    forecast_days: 7, temperature_unit: unit, wind_speed_unit: 'kmh', timezone: 'auto'
  });
}
const deg = (value) => `${Math.round(value)}°`;
function addText(parent, tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}
function render(name, data) {
  const { current, daily, hourly } = data;
  $('.place').textContent = name;
  $('.temp').textContent = deg(current.temperature_2m) + (unit === 'celsius' ? 'C' : 'F');
  $('.summary').textContent = describe(current.weather_code);
  $('.weather-symbol').textContent = iconFor(current.weather_code, current.is_day === 1);
  $('.feels').textContent = deg(current.apparent_temperature) + (unit === 'celsius' ? 'C' : 'F');
  $('.humidity').textContent = `${current.relative_humidity_2m}%`;
  $('.wind').textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  $('.rain-now').textContent = `${daily.precipitation_probability_max[0] ?? 0}%`;
  $('.today-high').textContent = deg(daily.temperature_2m_max[0]) + '°';
  $('.today-low').textContent = deg(daily.temperature_2m_min[0]) + '°';
  $('.today-rain').textContent = `${daily.precipitation_probability_max[0] ?? 0}%`;
  $('.outlook-text').textContent = `${describe(daily.weather_code[0])} expected today. ${daily.precipitation_probability_max[0] > 50 ? 'Keep an umbrella handy if you’re heading out.' : 'A nice chance to get outside and enjoy the day.'}`;
  $('.weather-tip').textContent = daily.precipitation_probability_max[0] > 50 ? 'An umbrella may come in handy today.' : 'Make the most of the weather outside.';
  $('#localTime').textContent = `Updated just now · ${data.timezone_abbreviation || data.timezone}`;
  const forecast = daily.time.map((date, i) => {
    const item = document.createElement('li');
    const day = new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' });
    addText(item, 'div', i === 0 ? 'Today' : day, 'day');
    addText(item, 'div', iconFor(daily.weather_code[i]), 'day-icon');
    addText(item, 'div', describe(daily.weather_code[i]), 'day-desc');
    const temps = addText(item, 'div', '', 'temps');
    temps.textContent = `${deg(daily.temperature_2m_max[i])} `; 
    const low = document.createElement('span');
    low.textContent = deg(daily.temperature_2m_min[i]);
    temps.append(low);
    addText(item, 'div', `☂ ${daily.precipitation_probability_max[i] ?? 0}%`, 'rain');
    return item;
  });
  $('.forecast').replaceChildren(...forecast);

  const now = new Date();
  const currentHour = now.toISOString().slice(0, 13);
  let start = hourly.time.findIndex((time) => time.slice(0, 13) >= currentHour);
  if (start < 0) start = 0;
  const hours = hourly.time.slice(start, start + 8).map((time, offset) => {
    const index = start + offset;
    const item = document.createElement('div');
    item.className = 'hour-item';
    const hour = new Date(time).toLocaleTimeString('en', { hour: 'numeric' });
    addText(item, 'span', offset === 0 ? 'Now' : hour);
    addText(item, 'i', iconFor(hourly.weather_code[index]));
    addText(item, 'b', deg(hourly.temperature_2m[index]) + (unit === 'celsius' ? '°' : '°'));
    addText(item, 'span', `☂ ${hourly.precipitation_probability[index] ?? 0}%`);
    return item;
  });
  $('.hourly-list').replaceChildren(...hours);
  results.hidden = false;
}
async function show(getPlace) {
  const id = ++requestId;
  statusText.textContent = 'Gathering your forecast…';
  results.hidden = true;
  try {
    const next = await getPlace();
    const data = await getForecast(next);
    if (id !== requestId) return;
    place = next;
    save('atmos-place', place);
    render(place.name, data);
    statusText.textContent = 'Here’s your latest forecast.';
  } catch (error) {
    if (id !== requestId) return;
    statusText.textContent = error instanceof TypeError ? 'Connection issue. Check your internet and try again.' : error.message;
  }
}
function updateUnitLabel() {
  unitBtn.innerHTML = unit === 'celsius' ? '<strong>°C</strong> <span>/</span> °F' : '°C <span>/</span> <strong>°F</strong>';
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const city = form.elements.city.value.trim();
  if (city) show(() => findCity(city));
});
$('.locate').addEventListener('click', () => {
  if (!navigator.geolocation) {
    statusText.textContent = 'Location is not supported in this browser.';
    return;
  }
  const id = ++requestId;
  statusText.textContent = 'Finding your location…';
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      if (id !== requestId) return;
      show(async () => ({ name: 'Your location', lat: coords.latitude, lon: coords.longitude }));
    },
    () => {
      if (id !== requestId) return;
      statusText.textContent = 'We couldn’t access your location. Search for a city instead.';
    },
    { timeout: 12000, enableHighAccuracy: false }
  );
});
unitBtn.addEventListener('click', () => {
  unit = unit === 'celsius' ? 'fahrenheit' : 'celsius';
  save('atmos-unit', unit);
  updateUnitLabel();
  if (place) show(async () => place);
});
themeSelect.value = load('atmos-theme') || 'midnight';
document.body.dataset.theme = themeSelect.value;
themeSelect.addEventListener('change', () => {
  document.body.dataset.theme = themeSelect.value;
  save('atmos-theme', themeSelect.value);
});
$('#todayDate').textContent = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date());
updateUnitLabel();
if (place) show(async () => place);
