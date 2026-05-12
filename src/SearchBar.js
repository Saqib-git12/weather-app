// import React from "react";
//  const SearchBar=({city,setCity,onSearch})=>{
//     return(
//         <form onSubmit={onSearch} className="search-form">
//             <input type="text" placeholder="Enter city" value={city} 
//             onChange={(e)=>setCity(e.target.value)}/>
//             <button type="submit">Search</button>
//         </form>
//     )
//  }
//  export default SearchBar

import React from "react";

const SearchBar = ({ city, setCity, onSearch }) => {
  return (
    <form
      onSubmit={onSearch}
      className="flex items-center gap-3"
    >
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl bg-white/80 outline-none border border-white/40 text-gray-700 placeholder-gray-500 shadow-md focus:ring-2 focus:ring-cyan-300 transition-all duration-300"
      />

      <button
        type="submit"
        className="px-5 py-3 rounded-xl bg-white text-cyan-600 font-semibold shadow-lg hover:scale-105 hover:bg-cyan-100 transition-all duration-300"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;