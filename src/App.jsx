import Loading from "./Components/Loading"
import Logo from "./Components/Logo"
import SearchBar from "./Components/SearchBar"
import WeatherData from "./Components/WeatherData"
import { useState, useEffect} from "react"


function App() {
const [City, setCity] = useState('')
const [LoadingScreen, setLoadongScreen] = useState(true)

useEffect(()=>{
  const timer = setTimeout(()=> setLoadongScreen(false),2000);
  return ()=> clearTimeout (timer);
},[]);
if (LoadingScreen) return <Loading />;
return (
  <>
  

  <div class="bg-[#0C003A] w-dvw min-h-dvh  ">
    <Logo />
    {City && <WeatherData City={City} />}
    <SearchBar setCity ={setCity}  />
    </div>
  </>
)
}

export default App
