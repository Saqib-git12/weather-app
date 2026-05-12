// import React,{useState,useEffect,useCallback,useMemo} from "react";
// function Weather(){
//     const[city,setCity]=useState("")
//     const[Weather,setWeather]=useState(null)
//     const[loading,setLoading]=useState(false)
//     const[error,setError]=useState("")

//     const API_KEY='2901dc70950dda13b057048883977389'

//     const fetchWeather=useCallback(async()=>{
//         if(!city) return
//         setLoading(true)
//         setError("")

// try{
//  const response=await fetch(
//     `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
//     if(!response.ok){
//         throw new Error("City not found")
//     }
//     const data=await response.json()
//     setWeather(data)
// }catch(err){
//     setError(err.message)
//     setWeather(null)
// }
// setLoading(false)
// },[city,API_KEY])

// useEffect(()=>{
//     fetchWeather()
// },[fetchWeather])

// const details=useMemo(()=>{
//     if(!Weather)return null
//     return{
//         name:Weather.name,
//         temp:Weather.main.temp,
//         min:Weather.main.temp_min,
//         max:Weather.main.temp_max,
//         humidity:Weather.main.humidity,
//         wind:Weather.wind.speed,
//         description:Weather.Weather[0].description,
//     }
// },[Weather])
// return(
//     <div style={{width:"300px",margin:"auto"}}>
//         <h2>Weather App</h2>
//         {/*input Field */}
//         <input type="text" placeholder="Enter City" value={city}
//         onChange={(e)=>setCity(e.target.value)}/>
//         <button onClick={fetchWeather}>Search</button>
//         {loading && <p>loading</p>}
//         {error && <p style={{color:"red"}}>{error}</p>}
//         {details && (
//             <div>
//                 <h3>{details.name}</h3>
//                 <p>Temperature:{details.temp}°C</p>
//                 <p>Min:{details.min}°C | Max:{details.max}°C</p>
//                 <p>Description:{details.description}</p>
//                 <p>Humidity:{details.humidity}%</p>
//                 <p>wind Speed:{details.wind}m/s</p>
//                 </div>
//         )}
//     </div>
// )

//         }
// export default Weather

import React, { useState, useCallback, useMemo } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "YOUR_API_KEY";

  const fetchWeather = useCallback(async () => {
    if (!city) {
      setError("Please enter a city");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError(err.message);
      setWeather(null);
    }

    setLoading(false);

  }, [city]);

  const details = useMemo(() => {
    if (!weather) return null;

    return {
      name: weather.name,
      temp: weather.main.temp,
      min: weather.main.temp_min,
      max: weather.main.temp_max,
      humidity: weather.main.humidity,
      wind: weather.wind.speed,
      description: weather.weather[0].description,
    };
  }, [weather]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-400 to-sky-300 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/30">

        <h2 className="text-4xl font-bold text-white text-center mb-6">
          Weather App
        </h2>

        {/* Search */}
        <div className="flex gap-3 mb-6">

          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl outline-none bg-white/80 text-gray-700 shadow-md"
          />

          <button
            onClick={fetchWeather}
            className="bg-white text-cyan-600 font-semibold px-5 py-3 rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
          >
            Search
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-white"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="bg-red-500/20 text-red-100 p-3 rounded-xl text-center">
            {error}
          </p>
        )}

        {/* Weather Details */}
        {details && (
          <div className="text-white text-center space-y-4 mt-6">

            <h3 className="text-3xl font-bold">
              {details.name}
            </h3>

            <p className="text-5xl font-extrabold">
              {Math.round(details.temp)}°C
            </p>

            <p className="capitalize text-lg">
              {details.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-4">

              <div className="bg-white/10 rounded-2xl p-4">
                <p>Min Temp</p>
                <p className="font-bold">{details.min}°C</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <p>Max Temp</p>
                <p className="font-bold">{details.max}°C</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <p>Humidity</p>
                <p className="font-bold">{details.humidity}%</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <p>Wind Speed</p>
                <p className="font-bold">{details.wind} m/s</p>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default Weather;