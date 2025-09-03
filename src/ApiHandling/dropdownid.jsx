import  React,{ useEffect, useState } from "react";
const countries = [
  { name: "India", value: "IN", cities: ["Delhi", "Mumbai"] },
  { name: "Pak", value: "PK", cities: ["Lahore", "Karachi"] },
  { name: "Bangladesh", value: "BG", cities: ["Dhaka", "Chittagong"] }
];

export default function CntryDrpdown() {
  // state to store the value of the country
  const [country, setCountry] = useState([]);


  return (
    <div className="App">
      {/* 1st DropDown */}
      <select value={country}  onChange={(e) => {setCountry(e.target.value)}} >
        <option value=""> Select a Country</option>
        {countries.map((item, index) => 
            <option key={index} value={index}>
              {item.name}
            </option>
        
        )}
      </select>

      {/* 2nd DropDown */}

      <select>
        {countries[country] &&
          countries[country].cities.map((item, index) => 
             <option value={index}>{item}</option>
          )}
      </select>
    </div>
  );
}
