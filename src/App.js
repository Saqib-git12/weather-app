import React,{useState,useCallback,useMemo} from "react"
import SearchBar from "./SearchBar"
import WeatherCard from "./WeatherCard"
import { fetchWeather } from "./api"
import "./styles.css"
function App(){
    const[city,setCity]=useState("");
    const[weather,setWeather]=useState(null);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");

    const handleSearch=useCallback(
        async (e)=>{
            e.preventDefault()
        if(!city){
            setError("Please Enter a city")
            return
        }
        setLoading(true)
        setError("")
        const data=await fetchWeather(city)
        if(data.cod==="404"){
            setError("city not found")
            setWeather(null)
        }else{
            setWeather(data)
        }
        setLoading(false)
        },[city]
    )
    const description =useMemo(()=>{
        return weather?.weather?.[0]?.description ||""
    },[weather])
    return (
        <div className="app">
            <h1>Weather App</h1>
            <SearchBar city={city} setCity={setCity} onSearch={handleSearch}/>
            {loading && <p>Loadinig....</p>}
            {error && <p className="error">{error}</p>}
            {weather && <WeatherCard data={weather}/>}
        </div>
    )
}
export default App