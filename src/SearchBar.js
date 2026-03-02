import React from "react";
 const SearchBar=({city,setCity,onSearch})=>{
    return(
        <form onSubmit={onSearch} className="search-form">
            <input type="text" placeholder="Enter city" value={city} 
            onChange={(e)=>setCity(e.target.value)}/>
            <button type="submit">Search</button>
        </form>
    )
 }
 export default SearchBar