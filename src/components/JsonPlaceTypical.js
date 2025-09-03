
import React,{useState,useEffect} from "react";

export default function JsonPlaceTypical(){

const[products,setProducts]= useState([]);

useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response=>response.json)
    .then(data => setProducts(data))
     .catch(err=>console.log(err))  
},[])

    return(
        <div>
     <ul>
        {products.map((list,index)=>(
                <li key={index}>{list.id} | {list.name}</li>        
                    ))
       }
     </ul>   
        </div>
    )
}