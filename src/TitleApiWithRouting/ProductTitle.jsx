
import React from "react";
import { useState,useEffect } from "react";
import { Link } from "react-router-dom";

export function ProductTitle(){
    const[Title,setTitle]= useState([]);

    useEffect(()=>{
        LoadTitle();
    },[])

 async function LoadTitle(){
    const response = await fetch("https://fakestoreapi.com/products")
    const item = await response.json()
    setTitle(item);
    }

    return(
        <div>
            <h1>Products</h1>
             <ul>
                {
                    Title.map(data=>
                      <li  key={data.id}>
                        <Link to={`/product/${data.id}`}>{data.title}</Link>
{/*Each link corresponds to a product and has a URL pathlike"/product/:id", where :id is the unique ID of the product.*/}                        <p>{data.description}</p>
                      </li>
                    )
                }
             </ul>
        </div>
    )
}