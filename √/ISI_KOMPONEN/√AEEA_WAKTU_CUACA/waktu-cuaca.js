/**
 * √ WAKTU & CUACA — inti waktu sistem √OS
 * API publik: window.SqrtTimeWeather.mount(), .refresh(), .getState(), .convertToOknelz()
 * Sumber cuaca: Open-Meteo (tanpa API key). Zona waktu tampilan: Asia/Jakarta.
 * Skala °N wajib dikalibrasi melalui dua titik resmi; tidak ada rumus °N yang diasumsikan.
 */
const TZ="Asia/Jakarta";
const FALLBACK={latitude:-7.875,longitude:110.358,label:"Yogyakarta (lokasi perkiraan)"};
let state={now:new Date(),weather:null,location:null,status:"Menunggu data cuaca",error:null,oknelz:null};
let timer=null,weatherTimer=null,root=null;
const $=id=>document.getElementById(id);
const fmt=(date,options)=>new Intl.DateTimeFormat("id-ID",{timeZone:TZ,...options}).format(date);
function readCalibration(){
 try{const c=JSON.parse(localStorage.getItem("sqrtos-oknelz-scale")||"null");
  if(!c||![c.c1,c.n1,c.c2,c.n2].every(Number.isFinite)||c.c1===c.c2)return null;
  return c;
 }catch{return null}
}
function convertToOknelz(celsius,calibration=readCalibration()){
 if(!Number.isFinite(celsius)||!calibration)return null;
 return calibration.n1+(celsius-calibration.c1)*(calibration.n2-calibration.n1)/(calibration.c2-calibration.c1);
}
function updateClock(){
 state.now=new Date();
 const time=$("mainClock"),date=$("mainDate"),day=$("mainDay"),month=$("mainMonth");
 if(time)time.textContent=fmt(state.now,{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
 if(date)date.textContent=fmt(state.now,{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 if(day)day.textContent=fmt(state.now,{day:"numeric"});
 if(month)month.textContent=fmt(state.now,{month:"long",year:"numeric"});
 const trayTime=$("clockTime"),trayDate=$("clockDate");
 if(trayTime)trayTime.textContent=fmt(state.now,{hour:"2-digit",minute:"2-digit",hour12:false});
 if(trayDate)trayDate.textContent=fmt(state.now,{day:"2-digit",month:"short",year:"numeric"});
 const calendar=document.getElementById("calendar-view");
 if(calendar&&calendar.dataset.live==="true")calendar.dispatchEvent(new CustomEvent("sqrt:calendar-tick",{detail:{now:state.now}}));
 root?.dispatchEvent(new CustomEvent("sqrt:time",{detail:{...state}}));
}
function updateTemperature(){
 const out=$("mainTemp"),raw=$("mainTempC");
 if(!out||!raw)return;
 const c=state.weather?.temperature;
 const n=convertToOknelz(c);
 out.textContent=n===null?"— °N":n.toFixed(2)+" °N";
 raw.textContent=Number.isFinite(c)?c.toFixed(1)+" °C · "+(state.location?.label||"lokasi cuaca"):"Data suhu belum tersedia";
}
async function fetchWeather(coords,label){
 state.status="Mengambil data cuaca";state.error=null;
 const status=$("weatherStatus");if(status)status.textContent="Cuaca: "+state.status+"…";
 const url=new URL("https://api.open-meteo.com/v1/forecast");
 url.search=new URLSearchParams({latitude:String(coords.latitude),longitude:String(coords.longitude),current:"temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",daily:"temperature_2m_max,temperature_2m_min,precipitation_probability_max",timezone:TZ,forecast_days:"1"}).toString();
 try{
  const response=await fetch(url,{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error("Layanan cuaca HTTP "+response.status);
  const data=await response.json();if(!Number.isFinite(data.current?.temperature_2m))throw new Error("Suhu tidak tersedia");
  state.weather={temperature:data.current.temperature_2m,feelsLike:data.current.apparent_temperature,humidity:data.current.relative_humidity_2m,wind:data.current.wind_speed_10m,precipitation:data.current.precipitation,code:data.current.weather_code,isDay:data.current.is_day,high:data.daily?.temperature_2m_max?.[0],low:data.daily?.temperature_2m_min?.[0],rainChance:data.daily?.precipitation_probability_max?.[0],observedAt:data.current.time};
  state.location={...coords,label};state.status="Data cuaca diperbarui";state.oknelz=readCalibration();
  updateTemperature();
  const details=[Number.isFinite(state.weather.humidity)?"kelembapan "+state.weather.humidity+"%":null,Number.isFinite(state.weather.wind)?"angin "+state.weather.wind+" km/j":null,Number.isFinite(state.weather.rainChance)?"peluang hujan "+state.weather.rainChance+"%":null].filter(Boolean).join(" · ");
  if(status)status.textContent="Cuaca "+label+" · "+details+" · diperbarui "+fmt(new Date(),{hour:"2-digit",minute:"2-digit"});
  root?.dispatchEvent(new CustomEvent("sqrt:weather",{detail:getState()}));
 }catch(error){state.error=error.message;state.status="Cuaca tidak tersedia";if(status)status.textContent="Cuaca belum dapat dimuat: "+error.message;updateTemperature();}
 return getState();
}
function locateAndFetch(){
 if(!navigator.geolocation)return fetchWeather(FALLBACK,FALLBACK.label);
 return new Promise(resolve=>navigator.geolocation.getCurrentPosition(
  p=>resolve(fetchWeather({latitude:p.coords.latitude,longitude:p.coords.longitude},"Lokasi perangkat")),
  ()=>resolve(fetchWeather(FALLBACK,FALLBACK.label)),
  {enableHighAccuracy:false,timeout:6500,maximumAge:600000}
 ));
}
function getState(){return JSON.parse(JSON.stringify(state));}
function mount(options={}){
 root=options.root||document;
 updateClock();clearInterval(timer);
 timer=setInterval(updateClock,1000);
 window.addEventListener("pageshow",updateClock);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateClock();});
 locateAndFetch();clearInterval(weatherTimer);
 weatherTimer=setInterval(locateAndFetch,15*60*1000);
 window.addEventListener("storage",e=>{if(e.key==="sqrtos-oknelz-scale"){state.oknelz=readCalibration();updateTemperature();}});
 window.addEventListener("sqrt:oknelz-calibration",()=>{state.oknelz=readCalibration();updateTemperature();});
 return api;
}
function destroy(){
 clearInterval(timer);clearInterval(weatherTimer);timer=weatherTimer=null;
 window.removeEventListener("pageshow",updateClock);
}
const api={mount,refresh:locateAndFetch,getState,convertToOknelz,destroy,timezone:TZ,version:"1.0.0"};
export {mount,refresh, getState,convertToOknelz,destroy};
export default api;
