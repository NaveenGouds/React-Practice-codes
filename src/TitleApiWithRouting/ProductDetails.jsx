
import React,{useState,useEffect}from "react";
import { useParams } from "react-router-dom";

export  function ProductDetails(){
    const {id}= useParams();

    const[product,setProduct]= useState(null);
    useEffect(()=>{
        loadDetailas();
    },[id]);
    
     async function loadDetailas(){
         const response = await fetch(`https://fakestoreapi.com/products/${id}`)
         const data = await response.json()
         setProduct(data);
    }
    return(
        <div>
            {
                product ? (
                    <div>
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                       <p>Price: ${product.price}</p>
                       <img  src={product.image} height="300" width="250" alt={product.id}/>
                    </div>
                ):(
                    <p>Loading...</p>
                )
            }
        </div>
    )
}