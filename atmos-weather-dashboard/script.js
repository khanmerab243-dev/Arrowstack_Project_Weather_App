const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const API_URL = 'https://api.open-meteo.com/v1/forecast';
const COUNTRIES_URL = 'https://restcountries.com/v3.1/all?fields=name,cca2,flags';
const $ = (selector) => document.querySelector(selector);
const form = $('.search'), statusText = $('.status'), results = $('.results');
const unitBtn = $('.unit-btn'), themeSelect = $('#themeSelect');
const countrySelect = $('#countrySelect'), cityInput = $('#cityInput'), suggestions = $('#citySuggestions');
let unit = load('atmos-unit') || 'celsius', place = load('atmos-place'), requestId = 0, countries = [];

function load(key){try{return JSON.parse(localStorage.getItem(key));}catch{return null;}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
function describe(code){
  if(code===0)return 'Clear sky'; if([1,2].includes(code))return 'Partly cloudy'; if(code===3)return 'Overcast';
  if([45,48].includes(code))return 'Fog'; if([51,53,55,56,57].includes(code))return 'Drizzle';
  if([61,63,65,66,67].includes(code))return 'Rain'; if([71,73,75,77].includes(code))return 'Snow';
  if([80,81,82].includes(code))return 'Rain showers'; if([85,86].includes(code))return 'Snow showers';
  if([95,96,99].includes(code))return 'Thunderstorm'; return 'Weather conditions';
}
function iconFor(code,isDay=true){
  if(code===0)return isDay?'☀️':'🌙'; if([1,2].includes(code))return isDay?'🌤️':'☁️'; if(code===3)return '☁️';
  if([45,48].includes(code))return '🌫️'; if([51,53,55,56,57].includes(code))return '🌦️';
  if([61,63,65,66,67,80,81,82].includes(code))return '🌧️'; if([71,73,75,77,85,86].includes(code))return '❄️'; return '⛈️';
}
async function getJSON(url,params={}){
  const response=await fetch(`${url}?${new URLSearchParams(params)}`);
  if(!response.ok)throw new Error('Weather service response issue. Please try again in a moment.');
  return response.json();
}
async function loadCountries(){
  try{
    const data=await getJSON(COUNTRIES_URL);
    countries=data.map(c=>({name:c.name?.common,code:c.cca2,flag:c.flag||''})).filter(c=>c.name&&c.code).sort((a,b)=>a.name.localeCompare(b.name));
    countrySelect.replaceChildren(new Option('Select a country',''));
    countries.forEach(c=>countrySelect.add(new Option(`${c.flag} ${c.name}`,c.code)));
    const preferred=place?.countryCode||'PK';
    countrySelect.value=countries.some(c=>c.code===preferred)?preferred:'PK';
    if(!countrySelect.value&&countries.length)countrySelect.value=countries[0].code;
    if(place?.name){cityInput.value=place.cityName||place.name.split(',')[0];}
    else cityInput.value='Islamabad';
    await loadCitySuggestions(cityInput.value||'');
  }catch{
    countrySelect.replaceChildren(new Option('Could not load countries',''));
    statusText.textContent='Country list could not load. Check your internet connection and refresh.';
  }
}
async function loadCitySuggestions(query){
  const code=countrySelect.value;
  if(!code||query.trim().length<2){suggestions.replaceChildren();return;}
  try{
    const data=await getJSON(GEO_URL,{name:query.trim(),count:12,language:'en',format:'json',countryCode:code});
    suggestions.replaceChildren();
    (data.results||[]).forEach(city=>{
      const label=[city.name,city.admin1].filter(Boolean).join(', ');
      suggestions.append(new Option(label,label));
    });
  }catch{/* suggestions are optional; submit still gives a clear message */}
}
async function findCity(name){
  const code=countrySelect.value;
  if(!code)throw new Error('Please choose a country first.');
  const data=await getJSON(GEO_URL,{name,count:10,language:'en',format:'json',countryCode:code});
  const match=data.results?.find(x=>x.country_code===code)||data.results?.[0];
  if(!match)throw new Error(`No matching city found in ${countrySelect.selectedOptions[0]?.textContent||'this country'}. Try another spelling.`);
  return {name:[match.name,match.admin1,match.country].filter((v,i,a)=>v&&a.indexOf(v)===i).join(', '),cityName:match.name,countryCode:match.country_code,country:match.country,lat:match.latitude,lon:match.longitude,timezone:match.timezone};
}
function getForecast({lat,lon}){
  return getJSON(API_URL,{latitude:lat,longitude:lon,
    current:'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day',
    hourly:'temperature_2m,weather_code,precipitation_probability',
    daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    forecast_days:7,temperature_unit:unit,wind_speed_unit:'kmh',timezone:'auto'});
}
const deg=value=>`${Math.round(value)}°`;
function addText(parent,tag,value,className){const el=document.createElement(tag);el.textContent=value;if(className)el.className=className;parent.append(el);return el;}
function render(name,data){
  const {current,daily,hourly}=data, suffix=unit==='celsius'?'C':'F';
  $('.place').textContent=name;
  $('.temp').textContent=deg(current.temperature_2m)+suffix;
  $('.summary').textContent=describe(current.weather_code);
  $('.weather-symbol').textContent=iconFor(current.weather_code,current.is_day===1);
  $('.feels').textContent=deg(current.apparent_temperature)+suffix;
  $('.humidity').textContent=`${current.relative_humidity_2m}%`;
  $('.wind').textContent=`${Math.round(current.wind_speed_10m)} km/h`;
  $('.rain-now').textContent=`${daily.precipitation_probability_max[0]??'—'}%`;
  $('.today-high').textContent=deg(daily.temperature_2m_max[0]);
  $('.today-low').textContent=deg(daily.temperature_2m_min[0]);
  $('.today-rain').textContent=`${daily.precipitation_probability_max[0]??'—'}%`;
  $('.outlook-text').textContent=`${describe(daily.weather_code[0])} expected today. ${daily.precipitation_probability_max[0]>50?'Keep an umbrella handy if you’re heading out.':'A good day to get outside and enjoy the weather.'}`;
  $('.weather-tip').textContent=daily.precipitation_probability_max[0]>50?'An umbrella may come in handy today.':'Make the most of the weather outside.';
  $('.local-time').textContent=`Local time: ${new Intl.DateTimeFormat('en',{hour:'numeric',minute:'2-digit',timeZone:data.timezone}).format(new Date())} · ${data.timezone_abbreviation||data.timezone}`;
  const days=daily.time.map((date,i)=>{
    const item=document.createElement('li');
    addText(item,'div',i===0?'Today':new Date(`${date}T12:00:00`).toLocaleDateString('en',{weekday:'short',timeZone:'UTC'}),'day');
    addText(item,'div',iconFor(daily.weather_code[i]),'day-icon');
    addText(item,'div',describe(daily.weather_code[i]),'day-desc');
    const temps=addText(item,'div',`${deg(daily.temperature_2m_max[i])} `,'temps');
    const low=document.createElement('span');low.textContent=deg(daily.temperature_2m_min[i]);temps.append(low);
    addText(item,'div',`☂ ${daily.precipitation_probability_max[i]??'—'}%`,'rain');return item;
  });
  $('.forecast').replaceChildren(...days);
  const currentTime=data.current.time;
  let start=hourly.time.findIndex(t=>t>=currentTime);
  if(start<0)start=0;
  const hours=hourly.time.slice(start,start+8).map((time,offset)=>{
    const i=start+offset,item=document.createElement('div');item.className='hour-item';
    const hour=new Date(`${time}:00Z`).toLocaleTimeString('en',{hour:'numeric',timeZone:'UTC'});
    addText(item,'span',offset===0?'Now':hour);
    addText(item,'i',iconFor(hourly.weather_code[i]));
    addText(item,'b',deg(hourly.temperature_2m[i]));
    addText(item,'span',`☂ ${hourly.precipitation_probability[i]??'—'}%`);return item;
  });
  $('.hourly-list').replaceChildren(...hours);results.hidden=false;
}
async function show(getPlace){
  const id=++requestId;statusText.textContent='Gathering the latest forecast…';results.hidden=true;
  try{const next=await getPlace();const data=await getForecast(next);if(id!==requestId)return;
    place=next;save('atmos-place',place);render(place.name,data);statusText.textContent='Forecast updated with the latest available weather data.';
  }catch(error){if(id!==requestId)return;statusText.textContent=error instanceof TypeError?'Connection issue. Check your internet and try again.':error.message;}
}
function updateUnitLabel(){unitBtn.innerHTML=unit==='celsius'?'<strong>°C</strong> <span>/</span> °F':'°C <span>/</span> <strong>°F</strong>';}
form.addEventListener('submit',e=>{e.preventDefault();const city=cityInput.value.trim();if(city)show(()=>findCity(city));});
countrySelect.addEventListener('change',()=>{suggestions.replaceChildren();cityInput.value='';statusText.textContent='Now enter a city in the selected country.';});
let suggestTimer;
cityInput.addEventListener('input',()=>{clearTimeout(suggestTimer);suggestTimer=setTimeout(()=>loadCitySuggestions(cityInput.value),250);});
$('.locate').addEventListener('click',()=>{
  if(!navigator.geolocation){statusText.textContent='Location is not supported in this browser.';return;}
  const id=++requestId;statusText.textContent='Finding your current location…';
  navigator.geolocation.getCurrentPosition(({coords})=>{
    if(id!==requestId)return;
    show(async()=>({name:'Your current location',lat:coords.latitude,lon:coords.longitude}));
  },()=>{if(id===requestId)statusText.textContent='Location access was not allowed. You can choose a country and city instead.';},{timeout:12000,enableHighAccuracy:false});
});
unitBtn.addEventListener('click',()=>{unit=unit==='celsius'?'fahrenheit':'celsius';save('atmos-unit',unit);updateUnitLabel();if(place)show(async()=>place);});
themeSelect.value=load('atmos-theme')||'midnight';document.body.dataset.theme=themeSelect.value;
themeSelect.addEventListener('change',()=>{document.body.dataset.theme=themeSelect.value;save('atmos-theme',themeSelect.value);});
$('#todayDate').textContent=new Intl.DateTimeFormat('en',{weekday:'long',month:'short',day:'numeric'}).format(new Date());
updateUnitLabel();loadCountries();
if(place?.lat&&place?.lon)show(async()=>place);
