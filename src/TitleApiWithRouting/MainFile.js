
import React from "react";
import { Routes,Route,BrowserRouter,Link } from "react-router-dom";
import { ProductTitle } from "./ProductTitle";
import { ProductDetails, } from "./ProductDetails";

export function MainIndexRoute(){
    return(
        <div>
            <BrowserRouter>
            <Routes>
                <Route path="/" element={<ProductTitle/>}></Route>
                 <Route path="/product/:id" element={<ProductDetails/>}></Route> 
            </Routes>
            </BrowserRouter>
        </div>
    )
}