# Atmos — Weather Dashboard

A polished, responsive weather dashboard built with HTML, CSS and vanilla JavaScript.

## Features
- Live current weather and a seven-day forecast
- Eight-hour weather outlook
- City search and browser geolocation
- Celsius / Fahrenheit toggle
- Four visual themes: Midnight, Ocean, Sunset and Light
- Remembers the last city, unit and theme
- Responsive layout for desktop, tablet and mobile
- Loading, empty and error states

## Run locally
Open `index.html` in a browser. An internet connection is required. For geolocation support, run a local server:

```bash
npx serve .
```

## Weather API
Weather and geocoding data are provided by [Open-Meteo](https://open-meteo.com/). No API key is required for non-commercial use.

## Files
- `index.html` — app structure
- `style.css` — responsive design and themes
- `script.js` — search, API requests, rendering and preferences
