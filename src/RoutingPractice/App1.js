
import React from "react";
import { Route,Routes,BrowserRouter } from "react-router-dom";
import { RoutingRegister } from "./Register";
import { RoutingLogin } from "./login";
import { MainPage } from "./MainPage";

export function App1(){
    return(
        <div className="container-fluid">
            <BrowserRouter>
            <Routes>
             <Route path="/" element={<RoutingRegister/>}  />
             <Route path='/register' element={<RoutingRegister/>} />
             <Route path='/login' element={<RoutingLogin/>}/>
             <Route path='/Main' element={<MainPage/>} />
            </Routes>
            </BrowserRouter>

        </div>
    )
}