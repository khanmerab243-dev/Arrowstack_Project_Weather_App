const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const API_URL = 'https://api.open-meteo.com/v1/forecast';
const COUNTRY_DATA = [{"name":"Aruba","code":"AW"},{"name":"Afghanistan","code":"AF"},{"name":"Angola","code":"AO"},{"name":"Anguilla","code":"AI"},{"name":"Åland Islands","code":"AX"},{"name":"Albania","code":"AL"},{"name":"Andorra","code":"AD"},{"name":"United Arab Emirates","code":"AE"},{"name":"Argentina","code":"AR"},{"name":"Armenia","code":"AM"},{"name":"American Samoa","code":"AS"},{"name":"Antarctica","code":"AQ"},{"name":"French Southern Territories","code":"TF"},{"name":"Antigua and Barbuda","code":"AG"},{"name":"Australia","code":"AU"},{"name":"Austria","code":"AT"},{"name":"Azerbaijan","code":"AZ"},{"name":"Burundi","code":"BI"},{"name":"Belgium","code":"BE"},{"name":"Benin","code":"BJ"},{"name":"Bonaire, Sint Eustatius and Saba","code":"BQ"},{"name":"Burkina Faso","code":"BF"},{"name":"Bangladesh","code":"BD"},{"name":"Bulgaria","code":"BG"},{"name":"Bahrain","code":"BH"},{"name":"Bahamas","code":"BS"},{"name":"Bosnia and Herzegovina","code":"BA"},{"name":"Saint Barthélemy","code":"BL"},{"name":"Belarus","code":"BY"},{"name":"Belize","code":"BZ"},{"name":"Bermuda","code":"BM"},{"name":"Bolivia","code":"BO"},{"name":"Brazil","code":"BR"},{"name":"Barbados","code":"BB"},{"name":"Brunei","code":"BN"},{"name":"Bhutan","code":"BT"},{"name":"Bouvet Island","code":"BV"},{"name":"Botswana","code":"BW"},{"name":"Central African Republic","code":"CF"},{"name":"Canada","code":"CA"},{"name":"Cocos (Keeling) Islands","code":"CC"},{"name":"Switzerland","code":"CH"},{"name":"Chile","code":"CL"},{"name":"China","code":"CN"},{"name":"Côte d'Ivoire","code":"CI"},{"name":"Cameroon","code":"CM"},{"name":"Congo, The Democratic Republic of the","code":"CD"},{"name":"Congo","code":"CG"},{"name":"Cook Islands","code":"CK"},{"name":"Colombia","code":"CO"},{"name":"Comoros","code":"KM"},{"name":"Cabo Verde","code":"CV"},{"name":"Costa Rica","code":"CR"},{"name":"Cuba","code":"CU"},{"name":"Curaçao","code":"CW"},{"name":"Christmas Island","code":"CX"},{"name":"Cayman Islands","code":"KY"},{"name":"Cyprus","code":"CY"},{"name":"Czech Republic","code":"CZ"},{"name":"Germany","code":"DE"},{"name":"Djibouti","code":"DJ"},{"name":"Dominica","code":"DM"},{"name":"Denmark","code":"DK"},{"name":"Dominican Republic","code":"DO"},{"name":"Algeria","code":"DZ"},{"name":"Ecuador","code":"EC"},{"name":"Egypt","code":"EG"},{"name":"Eritrea","code":"ER"},{"name":"Western Sahara","code":"EH"},{"name":"Spain","code":"ES"},{"name":"Estonia","code":"EE"},{"name":"Ethiopia","code":"ET"},{"name":"Finland","code":"FI"},{"name":"Fiji","code":"FJ"},{"name":"Falkland Islands (Malvinas)","code":"FK"},{"name":"France","code":"FR"},{"name":"Faroe Islands","code":"FO"},{"name":"Micronesia, Federated States of","code":"FM"},{"name":"Gabon","code":"GA"},{"name":"United Kingdom","code":"GB"},{"name":"Georgia","code":"GE"},{"name":"Guernsey","code":"GG"},{"name":"Ghana","code":"GH"},{"name":"Gibraltar","code":"GI"},{"name":"Guinea","code":"GN"},{"name":"Guadeloupe","code":"GP"},{"name":"Gambia","code":"GM"},{"name":"Guinea-Bissau","code":"GW"},{"name":"Equatorial Guinea","code":"GQ"},{"name":"Greece","code":"GR"},{"name":"Grenada","code":"GD"},{"name":"Greenland","code":"GL"},{"name":"Guatemala","code":"GT"},{"name":"French Guiana","code":"GF"},{"name":"Guam","code":"GU"},{"name":"Guyana","code":"GY"},{"name":"Hong Kong","code":"HK"},{"name":"Heard Island and McDonald Islands","code":"HM"},{"name":"Honduras","code":"HN"},{"name":"Croatia","code":"HR"},{"name":"Haiti","code":"HT"},{"name":"Hungary","code":"HU"},{"name":"Indonesia","code":"ID"},{"name":"Isle of Man","code":"IM"},{"name":"India","code":"IN"},{"name":"British Indian Ocean Territory","code":"IO"},{"name":"Ireland","code":"IE"},{"name":"Iran","code":"IR"},{"name":"Iraq","code":"IQ"},{"name":"Iceland","code":"IS"},{"name":"Israel","code":"IL"},{"name":"Italy","code":"IT"},{"name":"Jamaica","code":"JM"},{"name":"Jersey","code":"JE"},{"name":"Jordan","code":"JO"},{"name":"Japan","code":"JP"},{"name":"Kazakhstan","code":"KZ"},{"name":"Kenya","code":"KE"},{"name":"Kyrgyzstan","code":"KG"},{"name":"Cambodia","code":"KH"},{"name":"Kiribati","code":"KI"},{"name":"Saint Kitts and Nevis","code":"KN"},{"name":"South Korea","code":"KR"},{"name":"Kuwait","code":"KW"},{"name":"Laos","code":"LA"},{"name":"Lebanon","code":"LB"},{"name":"Liberia","code":"LR"},{"name":"Libya","code":"LY"},{"name":"Saint Lucia","code":"LC"},{"name":"Liechtenstein","code":"LI"},{"name":"Sri Lanka","code":"LK"},{"name":"Lesotho","code":"LS"},{"name":"Lithuania","code":"LT"},{"name":"Luxembourg","code":"LU"},{"name":"Latvia","code":"LV"},{"name":"Macao","code":"MO"},{"name":"Saint Martin (French part)","code":"MF"},{"name":"Morocco","code":"MA"},{"name":"Monaco","code":"MC"},{"name":"Moldova","code":"MD"},{"name":"Madagascar","code":"MG"},{"name":"Maldives","code":"MV"},{"name":"Mexico","code":"MX"},{"name":"Marshall Islands","code":"MH"},{"name":"North Macedonia","code":"MK"},{"name":"Mali","code":"ML"},{"name":"Malta","code":"MT"},{"name":"Myanmar","code":"MM"},{"name":"Montenegro","code":"ME"},{"name":"Mongolia","code":"MN"},{"name":"Northern Mariana Islands","code":"MP"},{"name":"Mozambique","code":"MZ"},{"name":"Mauritania","code":"MR"},{"name":"Montserrat","code":"MS"},{"name":"Martinique","code":"MQ"},{"name":"Mauritius","code":"MU"},{"name":"Malawi","code":"MW"},{"name":"Malaysia","code":"MY"},{"name":"Mayotte","code":"YT"},{"name":"Namibia","code":"NA"},{"name":"New Caledonia","code":"NC"},{"name":"Niger","code":"NE"},{"name":"Norfolk Island","code":"NF"},{"name":"Nigeria","code":"NG"},{"name":"Nicaragua","code":"NI"},{"name":"Niue","code":"NU"},{"name":"Netherlands","code":"NL"},{"name":"Norway","code":"NO"},{"name":"Nepal","code":"NP"},{"name":"Nauru","code":"NR"},{"name":"New Zealand","code":"NZ"},{"name":"Oman","code":"OM"},{"name":"Pakistan","code":"PK"},{"name":"Panama","code":"PA"},{"name":"Pitcairn","code":"PN"},{"name":"Peru","code":"PE"},{"name":"Philippines","code":"PH"},{"name":"Palau","code":"PW"},{"name":"Papua New Guinea","code":"PG"},{"name":"Poland","code":"PL"},{"name":"Puerto Rico","code":"PR"},{"name":"North Korea","code":"KP"},{"name":"Portugal","code":"PT"},{"name":"Paraguay","code":"PY"},{"name":"Palestine","code":"PS"},{"name":"French Polynesia","code":"PF"},{"name":"Qatar","code":"QA"},{"name":"Réunion","code":"RE"},{"name":"Romania","code":"RO"},{"name":"Russia","code":"RU"},{"name":"Rwanda","code":"RW"},{"name":"Saudi Arabia","code":"SA"},{"name":"Sudan","code":"SD"},{"name":"Senegal","code":"SN"},{"name":"Singapore","code":"SG"},{"name":"South Georgia and the South Sandwich Islands","code":"GS"},{"name":"Saint Helena, Ascension and Tristan da Cunha","code":"SH"},{"name":"Svalbard and Jan Mayen","code":"SJ"},{"name":"Solomon Islands","code":"SB"},{"name":"Sierra Leone","code":"SL"},{"name":"El Salvador","code":"SV"},{"name":"San Marino","code":"SM"},{"name":"Somalia","code":"SO"},{"name":"Saint Pierre and Miquelon","code":"PM"},{"name":"Serbia","code":"RS"},{"name":"South Sudan","code":"SS"},{"name":"Sao Tome and Principe","code":"ST"},{"name":"Suriname","code":"SR"},{"name":"Slovakia","code":"SK"},{"name":"Slovenia","code":"SI"},{"name":"Sweden","code":"SE"},{"name":"Eswatini","code":"SZ"},{"name":"Sint Maarten (Dutch part)","code":"SX"},{"name":"Seychelles","code":"SC"},{"name":"Syria","code":"SY"},{"name":"Turks and Caicos Islands","code":"TC"},{"name":"Chad","code":"TD"},{"name":"Togo","code":"TG"},{"name":"Thailand","code":"TH"},{"name":"Tajikistan","code":"TJ"},{"name":"Tokelau","code":"TK"},{"name":"Turkmenistan","code":"TM"},{"name":"Timor-Leste","code":"TL"},{"name":"Tonga","code":"TO"},{"name":"Trinidad and Tobago","code":"TT"},{"name":"Tunisia","code":"TN"},{"name":"Turkey","code":"TR"},{"name":"Tuvalu","code":"TV"},{"name":"Taiwan","code":"TW"},{"name":"Tanzania","code":"TZ"},{"name":"Uganda","code":"UG"},{"name":"Ukraine","code":"UA"},{"name":"United States Minor Outlying Islands","code":"UM"},{"name":"Uruguay","code":"UY"},{"name":"United States","code":"US"},{"name":"Uzbekistan","code":"UZ"},{"name":"Holy See (Vatican City State)","code":"VA"},{"name":"Saint Vincent and the Grenadines","code":"VC"},{"name":"Venezuela","code":"VE"},{"name":"Virgin Islands, British","code":"VG"},{"name":"Virgin Islands, U.S.","code":"VI"},{"name":"Vietnam","code":"VN"},{"name":"Vanuatu","code":"VU"},{"name":"Wallis and Futuna","code":"WF"},{"name":"Samoa","code":"WS"},{"name":"Yemen","code":"YE"},{"name":"South Africa","code":"ZA"},{"name":"Zambia","code":"ZM"},{"name":"Zimbabwe","code":"ZW"}];
const $ = (selector) => document.querySelector(selector);
const form = $('.search'), statusText = $('.status'), results = $('.results');
const unitBtn = $('.unit-btn'), themeSelect = $('#themeSelect');
const countrySelect = $('#countrySelect'), cityInput = $('#cityInput'), suggestions = $('#citySuggestions');
let unit = load('atmos-unit') || 'celsius', place = load('atmos-place'), requestId = 0, countries = COUNTRY_DATA;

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
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch(`${url}?${new URLSearchParams(params)}`,{signal:controller.signal,headers:{'Accept':'application/json'}});
    if(!response.ok)throw new Error(`Weather service is temporarily unavailable (${response.status}). Please try again.`);
    const data=await response.json();
    if(data.error)throw new Error(data.reason||'The weather service could not find this location.');
    return data;
  }catch(error){
    if(error.name==='AbortError')throw new Error('The request took too long. Please check your connection and try again.');
    throw error;
  }finally{clearTimeout(timeout);}
}
async function loadCountries(){
  // Country names and ISO codes are bundled locally: this dropdown works even
  // when third-party country-list services are unavailable.
  countrySelect.replaceChildren(new Option('Select a country',''));
  countries=[...COUNTRY_DATA].sort((a,b)=>a.name.localeCompare(b.name));
  countries.forEach(c=>{
    const flag=String.fromCodePoint(...[...c.code].map(ch=>127397+ch.charCodeAt(0)));
    countrySelect.add(new Option(`${flag} ${c.name}`,c.code));
  });
  const preferred=place?.countryCode||'PK';
  countrySelect.value=countries.some(c=>c.code===preferred)?preferred:'PK';
  cityInput.value=place?.cityName || (countrySelect.value==='PK'?'Islamabad':'');
  if(cityInput.value) await loadCitySuggestions(cityInput.value);
  if(place?.lat&&place?.lon){show(async()=>place);}
  else if(countrySelect.value==='PK') show(()=>findCity('Islamabad'));
  statusText.textContent='Choose a country and city, or use your current location.';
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
  const match=data.results?.find(x=>x.country_code===code);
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
