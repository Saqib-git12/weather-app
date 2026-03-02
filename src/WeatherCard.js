import React from "react";
const weatherCard=({data})=>{
    if(!data) return null;
    return(
        <div className="wearher-card">
            <h2>{data?.name}</h2>
            <h3>{data?.weather?.[0]?.main}</h3>
            <p>Temperature:{data?.main?.temp}°C</p>
            <p>Min:{data?.main?.temp_min}°C|Max:{data?.main?.temp_max}°C</p>
            <p>Humidity:{data?.main?.humidity}%</p>
            <p>Wind speed:{data?.wind?.speed}m/s</p>
        </div>
    )
}
export default weatherCard