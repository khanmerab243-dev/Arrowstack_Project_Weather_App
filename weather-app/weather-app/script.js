const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const API_URL = 'https://api.open-meteo.com/v1/forecast'

const $ = (sel) => document.querySelector(sel)

const form = $('.search')
const statusText = $('.status')
const results = $('.results')
const unitBtn = $('.unit')

let unit = load('unit') || 'celsius'
let place = load('place')
let request = 0

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    console.warn(`Unable to save ${key}`)
  }
}

function describe(code) {
  if (code === 0) return 'Clear sky'
  if (code <= 2) return 'Partly cloudy'
  if (code === 3) return 'Overcast'
  if (code <= 48) return 'Fog'
  if (code <= 57) return 'Drizzle'
  if (code <= 67) return 'Rain'
  if (code <= 77) return 'Snow'
  if (code <= 82) return 'Rain showers'
  if (code <= 86) return 'Snow showers'
  return 'Thunderstorm'
}

async function getJSON(url, params) {
  const res = await fetch(`${url}?${new URLSearchParams(params)}`)
  if (!res.ok) throw new Error('The weather service is unavailable.')
  return res.json()
}

async function findCity(name) {
  const data = await getJSON(GEO_URL, { name, count: 1 })
  const match = data.results?.[0]
  if (!match) throw new Error(`No city found for "${name}".`)
  return {
    name: [match.name, match.country].filter(Boolean).join(', '),
    lat: match.latitude,
    lon: match.longitude,
  }
}

function getForecast({ lat, lon }) {
  return getJSON(API_URL, {
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    temperature_unit: unit,
    timezone: 'auto',
  })
}

const deg = (value) => `${Math.round(value)}°`

function addText(parent, tag, text) {
  const el = document.createElement(tag)
  el.textContent = text
  parent.append(el)
}

function render(name, { current, daily }) {
  $('.place').textContent = name
  $('.temp').textContent = deg(current.temperature_2m) + (unit === 'celsius' ? 'C' : 'F')
  $('.summary').textContent = describe(current.weather_code)
  $('.feels').textContent = deg(current.apparent_temperature)
  $('.humidity').textContent = `${current.relative_humidity_2m}%`
  $('.wind').textContent = `${Math.round(current.wind_speed_10m)} km/h`

  const days = daily.time.map((date, i) => {
    const item = document.createElement('li')
    item.className = 'card'
    const day = new Date(`${date}T00:00`).toLocaleDateString('en', { weekday: 'short' })
    const rain = daily.precipitation_probability_max[i]

    addText(item, 'strong', i === 0 ? 'Today' : day)
    addText(item, 'span', describe(daily.weather_code[i]))
    addText(item, 'span', `${deg(daily.temperature_2m_max[i])} / ${deg(daily.temperature_2m_min[i])}`)
    addText(item, 'small', rain == null ? '' : `Rain ${rain}%`)
    return item
  })

  $('.forecast').replaceChildren(...days)
  results.hidden = false
}

async function show(getPlace) {
  const id = ++request
  statusText.textContent = 'Loading...'
  results.hidden = true

  try {
    const next = await getPlace()
    const data = await getForecast(next)
    if (id !== request) return

    place = next
    save('place', place)
    render(place.name, data)
    statusText.textContent = ''
  } catch (err) {
    if (id !== request) return
    statusText.textContent =
      err instanceof TypeError ? 'Network error. Check your connection.' : err.message
  }
}

function setUnitLabel() {
  unitBtn.textContent = unit === 'celsius' ? 'Show °F' : 'Show °C'
}

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const city = form.elements.city.value.trim()
  if (city) show(() => findCity(city))
})

$('.locate').addEventListener('click', () => {
  if (!navigator.geolocation) {
    statusText.textContent = 'Location is not supported in this browser.'
    return
  }

  const id = ++request
  statusText.textContent = 'Finding your location...'

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      if (id !== request) return
      show(async () => ({ name: 'Your location', lat: coords.latitude, lon: coords.longitude }))
    },
    () => {
      if (id !== request) return
      statusText.textContent = 'Could not get your location. Search for a city instead.'
    },
    { timeout: 10000 },
  )
})

unitBtn.addEventListener('click', () => {
  unit = unit === 'celsius' ? 'fahrenheit' : 'celsius'
  save('unit', unit)
  setUnitLabel()
  if (place) show(async () => place)
})

setUnitLabel()
if (place) show(async () => place)
