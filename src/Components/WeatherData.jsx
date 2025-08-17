import React, { useEffect, useState } from 'react'
import {motion} from 'framer-motion'
import axios from 'axios'
import '../Style/WeatherData.css'


import Hot from '../assets/Images/hot-water.gif'
import Wind from '../assets/Images/wind_17484928.gif'

import ClearSun from '../assets/Images/sun-clr.gif'
import Rain from '../assets/Images/rain.gif'
import Foggy from '../assets/Images/foggy.gif'
import Snow from '../assets/Images/snow.gif'
import Strom from '../assets/Images/strom.gif'
import Clouds from '../assets/Images/clouds.gif'
import Drizzle from '../assets/Images/drizzle.gif'
import Windy from '../assets/Images/windy.gif'


const WeatherData = ({City}) => {
const [weatherData, setWeatherData] = useState(null)
const apiKey ="16d7f8342915ca77a759165ae3648346";
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

useEffect(() =>{
  
const fetchdata = async ()=>{
if (!City) return;
try{
const response = await axios.get(apiUrl+ City+ `&appid=${apiKey}` )
const data = response.data
setWeatherData(response.data)
// console.log(data)
}catch (error) {
  if (error.response?.status === 404){
    setWeatherData(null)
    alert('City Not Found')
    return;

  }
}finally{
  
}
}
fetchdata();
},[City])
if(!weatherData){
return null;
}
/* -----Weahter Imgs Set----- */
const WeatherCondition = weatherData.weather?.[0]?.main.toLowerCase() || '';
//Function On W-Img Change
const getWeatherImg = () =>{
if (WeatherCondition.includes('rain')){
return Rain;
}else if(WeatherCondition.includes('snow')) {
return Snow;
}else if(WeatherCondition.includes('clouds')){
return Clouds;
}else if(WeatherCondition.includes('fog') || WeatherCondition.includes('mist')){
return Foggy;
}else if (WeatherCondition.includes('strom')){
return Strom;
}else if(WeatherCondition.includes('drizzle')){
return Drizzle;
}else if(WeatherCondition.includes('windy')){
  return Windy;
}else{
return ClearSun;
}

if (response === '404'){



}
}

return (
<>
<div class="w-dvw h-vh flex justify-center items-center">
<motion.div 
initial={{ opacity: 0}}
animate={{ opacity: 1}}
transition={{duration:0.5}}
> 
<div className="Information w-50 h-0 left-0 absolute" >
  <motion.div
  initial={{ y: -20 }}
  animate={{ y: 0 }}
  transition={{ type: "spring", stiffness: 100 }}
  >
    <div id="CityInput"className="absolute top-30  left-0.5 justify-center items-center  bg-red-400 w-18">
       <p className='text-center '>{weatherData.name ? `${weatherData.name}` : 'Loading...'} </p>
    </div>
    </motion.div>
    <div id='Information' className="bg-amber-50 opacity-9 left-1  w-50 h-50 shadow-lg backdrop:blur absolute justify-center items-center flex top-30">
</div>
<div id="Sub-Information" className='absolute top-40 flex left-1.5 gap-y-2 '>
  <section className='justify-center items-center space-y-2' >
  <p> 
    Country {weatherData.sys ? `${weatherData.sys.country}` :''}
  </p>
 <p>
    Feels like {weatherData.main ? `${Math.round(weatherData.main.feels_like)}` :''}°
  </p>
  <p>Visibility {weatherData.visibility ? `${Math.round(weatherData.visibility/1000)} `: ''}<small>km</small>

  </p>
  <p>Air Pressure {weatherData.main ?   `${Math.round(weatherData.main.pressure)}`: ''} <small>hPa</small></p>
  <p className='inline-flex gap-1 items-center 'id="Welcome">Thank you For Vist</p>
</section>
</div>
</div>
<div className="relative w-full h-dvh items-center justify-center  flex">

<motion.section
    initial={{ y: -20 }}
  animate={{ y: 0 }}
  transition={{ type: "spring", stiffness: 100 }}
>
<img src={getWeatherImg()}
 alt={WeatherCondition}
className="w-45 hover:shadow-lg hover:shadow-cyan-300 transition-all duration-300"

  />
<h5 className="text-blue-300 ">{WeatherCondition}</h5>   
</motion.section>

</div>
</motion.div>
<motion.div
className="main" class= "justify-center items-center absolute bottom-2 left-5"
initial={{ x: -50 }}
animate={{ x: 0}}
transition={{ delay: 0.2}}
>
<section> 
<img src={Hot} alt="" 
width={"68px"}
className="bottom-15 relative right-3"
/>
<motion.p
className="text-white  relative bottom-12 left-0.5"
whileTap={{ scale: 0.95}}
>
{weatherData.main ?   `${Math.round(weatherData.main.humidity)} %` :'Loading...'}
            </motion.p>
<h1 className="text-red-500 text-1xl font-bold z-0 relative bottom-5">Himudity</h1>


</section>
</motion.div>
<motion.div 
className= "justify-center items-center absolute bottom-2 right-5"
initial={{x:50}}
animate={{ x: 0}}
transition={{ delay: 0.2}}

>
<section> 
<img src={Wind} alt="" width={"68px"} class="bottom-15 relative right-3"/>
<p className="text-white  relative bottom-12 left-0.5">
{weatherData.wind ? `${Math.round(weatherData.wind.speed)} km/h` : 'Loading'}
</p>
<h1 className="text-sky-500 text-1xl font-bold z-0 relative bottom-5">Wind Speed</h1>
</section>
</motion.div>
<motion.div 
className= "justify-center items-center absolute bottom-8 "
initial={{ y:-50}}
animate={{y:0}}
transition={{delay:0.3}}
>

<section> 
<h1 
className="text-zinc-400 text-1xl font-bold z-0 relative bottom-25 text-shadow-fuchsia-300"
>
{weatherData.name ?  `${weatherData.name}` : 'Loading...'}
</h1>
<p className="text-white  relative bottom-22 right-0.8 font-serif font-bold">
{weatherData.main ? `${Math.round(weatherData.main.temp)}°C` : 'Loading'}

</p>
</section>
</motion.div>

<div className=" bg-[#ffffff] opacity-9 w-dvw h-50 shadow-lg backdrop-blur absolute bottom-0 z-0"> 
</div>

</div>
</>
)}

export default WeatherData