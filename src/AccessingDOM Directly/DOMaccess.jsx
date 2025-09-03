import React,{useRef} from "react";

export function UseRef(){

    const mydivRef = useRef(null);

      function handleColorClick(){
        if(mydivRef.current){
            mydivRef.current.style.backgroundColor='lightpink'
        }
      }
    return(
        <div>
         <h1>Acessing Dom element Directly</h1>
         <div ref={mydivRef}  style={{padding:'20px',border:'2px solid black',width:'500px'}}>
        This is a div element
         </div>
         <button onClick={handleColorClick}>Change Bg color</button>
        </div>
    )
}