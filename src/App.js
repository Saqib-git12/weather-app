// import React,{useState,useCallback,useMemo} from "react"
// import SearchBar from "./SearchBar"
// import WeatherCard from "./WeatherCard"
// import { fetchWeather } from "./api"
// import "./styles.css"
// function App(){
//     const[city,setCity]=useState("");
//     const[weather,setWeather]=useState(null);
//     const[loading,setLoading]=useState(false);
//     const[error,setError]=useState("");

//     const handleSearch=useCallback(
//         async (e)=>{
//             e.preventDefault()
//         if(!city){
//             setError("Please Enter a city")
//             return
//         }
//         setLoading(true)
//         setError("")
//         const data=await fetchWeather(city)
//         if(data.cod==="404"){
//             setError("city not found")
//             setWeather(null)
//         }else{
//             setWeather(data)
//         }
//         setLoading(false)
//         },[city]
//     )
//     const description =useMemo(()=>{
//         return weather?.weather?.[0]?.description ||""
//     },[weather])
//     return (
//         <div className="app">
//             <h1>Weather App</h1>
//             <SearchBar city={city} setCity={setCity} onSearch={handleSearch}/>
//             {loading && <p>Loadinig....</p>}
//             {error && <p className="error">{error}</p>}
//             {weather && <WeatherCard data={weather}/>}
//         </div>
//     )
// }
// export default App

import React, { useState, useCallback, useMemo } from "react";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import { fetchWeather } from "./api";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = useCallback(
    async (e) => {
      e.preventDefault();

      if (!city) {
        setError("Please enter a city");
        return;
      }

      setLoading(true);
      setError("");

      const data = await fetchWeather(city);

      if (data.cod === "404") {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
      }

      setLoading(false);
    },
    [city]
  );

  const description = useMemo(() => {
    return weather?.weather?.[0]?.description || "";
  }, [weather]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-sky-400 to-cyan-300 flex items-center justify-center px-4">
      
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/30">
        
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">
            Weather App
          </h1>
          <p className="text-white/80 mt-2 text-sm">
            Search any city and get live weather updates
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            city={city}
            setCity={setCity}
            onSearch={handleSearch}
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-white"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="bg-red-500/20 text-red-100 border border-red-300 rounded-xl p-3 text-center font-medium">
            {error}
          </p>
        )}

        {/* Weather Card */}
        {weather && (
          <div className="mt-6 bg-white/10 rounded-2xl p-4 shadow-lg border border-white/20">
            <WeatherCard data={weather} />

            <p className="text-center text-white mt-4 capitalize text-lg font-medium">
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;