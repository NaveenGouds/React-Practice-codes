  import React,{useState} from "react"
import { useContext } from "react";

var  userDetailsContext=React.createContext(null);

export default function ContextDemo()
{
     const[userDetails]=useState({
        UserName:'John',
        Email:'john@gmail.com' 
      })
   
      return(
        <div className="container-fluid">
        <userDetailsContext.Provider value={userDetails}>
            <h2>Site Index-{userDetails.UserName}</h2>
            <HeaderComponent/>
            </userDetailsContext.Provider>
        </div>
    )

    }
function HeaderComponent(){
    var userDetails=useContext(userDetailsContext);
    return(  
        <div className="bg-info text-white" style={{height:'160px',padding:'10px'}}>
            <h2>Home-{userDetails.UserName}</h2>
            <NavBarComponent/>
        </div>
    )
}

function NavBarComponent(){
    var userDetails=useContext(userDetailsContext);
    return(
        <div className="btn-toolbar bg-dark text-white justify-content-between">
            <div className="btn-group">
                <button className="btn btn-dark">Amazon</button>
            </div >
            <div className="btn-group">
             <button className="btn btn-dark ">{userDetails.Email}</button>
            </div>
        </div>
    )
}