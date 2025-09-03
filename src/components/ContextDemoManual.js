import React,{useState} from "react"
import { useContext } from "react";

var  userDetailsContext=React.createContext(null);

export default function ContextDemoManual()
{
     const[userDetails,setUserDetails]=useState({
        UserName:'',
        Email:''

      })
         function handleUser(e){
            setUserDetails({
                UserName:e.target.value,
                Email:userDetails.Email
            })
         }
         function handleEmail(e){
            setUserDetails({
                UserName:userDetails.UserName,
                Email:e.target.value
            })
         }
         function handleSet(e){
            setUserDetails({
                UserName:userDetails.UserName,
                Email:userDetails.Email
            })
         }
   
      return(
        <div className="container-fluid">
        <userDetailsContext.Provider value={userDetails}>
            <h2>Site Index-{userDetails.UserName}</h2>
            <dl>
                <dt>UserName</dt>
                <dd><input type="text" onChange={handleUser}/></dd>
                <dt>Email</dt>
                <dd><input type="email" onChange={handleEmail}/></dd>
            </dl>
            <button onClick={handleSet}>SetData</button>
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