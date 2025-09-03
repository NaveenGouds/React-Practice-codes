

 import React,{useRef} from "react";

export default function Userefhook(){

    const count = useRef(0);
    
   function CheckValue(){
    count.current++;
    console.log("Current value :" + count.current)
   }
    return(
         <div>
            <h4>{count.current}</h4>
            <button onClick={CheckValue}>Check Value</button>
         </div>
    )
} 