
import React,{useState,useEffect} from "react";

export default function Exercise4(){
    const[count,setCount]=useState(0);
    const increment=()=>{
   setCount(count+1);
    }
    return(
        <div>
            <button onClick={increment}>Increment</button>
            <button onClick={()=>setCount(count+1)}>Increment</button>
        <p>Count:{count}</p>
        </div>
    )
}