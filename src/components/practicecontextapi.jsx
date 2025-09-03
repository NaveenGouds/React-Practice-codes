import React from "react";
import { useState,useContext } from "react";
 
//  1) creating a new context memory  for a component
const userDetailsContext = React.createContext(null);

 export function PracticecontextDemo(){
    const[userdetails,setUserDetails]=useState({
        UserName:"Naveen",
        Email:"naveen@gmail.com",

    })
    return(
        <div className="container-fluid">
            {/* 2) provide value into context*/}
            <userDetailsContext.Provider value={userdetails}>
                <h2>Main-{userdetails.UserName}</h2>
            <ComponentOne/>
            </userDetailsContext.Provider>

        </div>
    )
 }

 function ComponentOne(){
    {/* you have to inject into any component and inner component have to access the context*/}
    var userdetails= useContext(userDetailsContext)
    return(
        <div className="bg-info text-white" style={{height:'160px',padding:'10px'}}>
            <h2>one-{userdetails.UserName}</h2>
            <ComponentTwo/>
        </div>
    )
 }
 function ComponentTwo(){
    var userdetails= useContext(userDetailsContext)
    return(
        <div className="bg-black text-white justify-content-between" >
            <h2>two-{userdetails.Email}</h2>
        </div>
    )
 }