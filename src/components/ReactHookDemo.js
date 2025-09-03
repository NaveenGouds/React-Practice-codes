
import { useState,useEffect } from "react"


export default function ReactHookDemo()
{
    const [msg,setMsg]= useState();

       function handleSuccessClick(){
        setMsg(<SuccessComponent/>)
       }
       function handleErrorClick(){
        setMsg(<ErrorComponent/>)
       }
    return(
        <div className="conatiner-fluid">
            <button onClick={handleSuccessClick}>Success</button>
            <button onClick={handleErrorClick}>Invalid</button>
        <hr/>
        <div>
            {msg}
        </div>
        </div>
        
    )
}
function ErrorComponent(){
    useEffect(()=>{
        alert('Error component will mount');
        return(()=>{
            alert('Error component will unmount')
        })
    },[])
    return(
        <div>
            <h2>Invalid Details</h2>
        </div>

    )
}

function SuccessComponent(){
    useEffect(()=>{
        alert('success component will mount');
        return(()=>{
            alert('success component will unmount')
        })
    },[])
    return(
        <div>
            <h2>Login success</h2>
        </div>
    )
}