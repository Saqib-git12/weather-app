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