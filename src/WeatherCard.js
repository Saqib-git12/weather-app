// import React from "react";
// const weatherCard=({data})=>{
//     if(!data) return null;
//     return(
//         <div className="wearher-card">
//             <h2>{data?.name}</h2>
//             <h3>{data?.weather?.[0]?.main}</h3>
//             <p>Temperature:{data?.main?.temp}°C</p>
//             <p>Min:{data?.main?.temp_min}°C|Max:{data?.main?.temp_max}°C</p>
//             <p>Humidity:{data?.main?.humidity}%</p>
//             <p>Wind speed:{data?.wind?.speed}m/s</p>
//         </div>
//     )
// }
// export default weatherCard

import React from "react";

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/30 text-white text-center space-y-4">
      
      {/* City Name */}
      <h2 className="text-3xl font-bold tracking-wide">
        {data?.name}
      </h2>

      {/* Weather Condition */}
      <h3 className="text-xl font-semibold text-cyan-100">
        {data?.weather?.[0]?.main}
      </h3>

      {/* Temperature */}
      <div>
        <p className="text-5xl font-extrabold">
          {Math.round(data?.main?.temp)}°C
        </p>
      </div>

      {/* Min / Max */}
      <div className="flex justify-center gap-6 text-sm md:text-base">
        <p>
          <span className="font-semibold">Min:</span>{" "}
          {Math.round(data?.main?.temp_min)}°C
        </p>

        <p>
          <span className="font-semibold">Max:</span>{" "}
          {Math.round(data?.main?.temp_max)}°C
        </p>
      </div>

      {/* Extra Details */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        
        <div className="bg-white/10 rounded-2xl p-3">
          <p className="text-sm text-cyan-100">Humidity</p>
          <p className="text-lg font-bold">
            {data?.main?.humidity}%
          </p>
        </div>

        <div className="bg-white/10 rounded-2xl p-3">
          <p className="text-sm text-cyan-100">Wind Speed</p>
          <p className="text-lg font-bold">
            {data?.wind?.speed} m/s
          </p>
        </div>

      </div>
    </div>
  );
};

export default WeatherCard;