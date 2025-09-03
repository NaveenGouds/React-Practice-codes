
import React from "react";
import { useState,useEffect } from "react";

export default function Exercise2(){
    const[count,setCount]=useState(0);

    useEffect(()=>{
     const Interval=setInterval(()=>{
     setCount(count + 1);
     },2000);
     return ()=> clearInterval(Interval);
    },[]);

    return(
        <>
            <p>Count:{count}</p>
        </>
    )
}