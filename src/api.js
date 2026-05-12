const API_KEY=process.env.REACT_APP_WEATHER_KEY
export const fetchWeather=async(city)=>{
try{
const URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  const response=await fetch(URL)
  const data=await response.json()
  return data  
}catch(error){
    console.error("API ERROR",error)
    return null
}
}