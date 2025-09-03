
import React from "react";
import { Link } from "react-router-dom";

export function Unregister(){
    
    return(
        <div className="conatiner-fluid">
       <h2>Unable to Find Your Account</h2>
       <p><span><Link to='/register'>Register</Link></span></p>
        </div>
    )

}