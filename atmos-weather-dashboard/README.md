# ATMOS Weather Dashboard

A responsive weather dashboard styled around the ATMOS concept image.

## Files
- `index.html` — page structure and country/city controls
- `style.css` — visual design, responsive layout, glass panels and themes
- `script.js` — country list, city search, geolocation, live forecast and unit/theme preferences

## Run
Open `index.html` in a modern browser, or use VS Code Live Server. Internet access is required.

## Data sources
- Open-Meteo Geocoding API: city lookup and coordinates
- Open-Meteo Forecast API: current conditions, hourly forecast and 7-day forecast
- REST Countries API: country dropdown

No API key is required for the included public endpoints. Weather values are live API responses, not hard-coded demo values. Forecast accuracy depends on the source model, location accuracy, update cycle and local conditions; no forecast can guarantee exact future weather.

## Notes
- Choose a country, type a city, select a suggested match (or press Explore).
- Use the location button over HTTPS or on localhost; browsers restrict geolocation on insecure pages.
- Temperature preference, theme and last selected place are saved in local storage.
