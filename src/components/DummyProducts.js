
import React,{useState,useEffect} from "react";

export function DummyProducts(){
const[categories,setCategories]=useState([]);
const[products,setProducts]=useState({products:[]});

   useEffect(()=>{
    fetch('https://dummyjson.com/products/categories')
    .then(response=>response.json())
    .then(data=>{
        setCategories(data)
        console.log(data)
    })

   },[]) 


   useEffect(()=>{
       fetch('https://dummyjson.com/products')
       .then(response=>response.json())
       .then(data=>{
        setProducts(data)
        console.log(data);
       })
   },[])
   return(
    <div className="conatiner-fluid">
        <h2>Categories</h2>
   {  
    categories.map(category=>
       <li key = { category }>{ category }</li> 
    )
   }

     <div>
<h2>product Details</h2>
<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>TITLE</th> <br/>
            <th>PRICE</th> <br/>
            <th>DESCRIPTION</th><br/>
            <th>IMAGES</th>
        </tr>
    </thead>
    <tbody>
        {
         products.products.map(product=>
                <tr key={products.id}>
                    <td>{product.id}</td>
                    <td>{product.title}</td>
                    <td>{product.price}</td> <br/>
                    <td>{product.description}</td> <br/>
                    <td><img src={product.images } height="100px" width="100px"/></td>
                </tr>
                
                )
        }
    </tbody>
</table>
       </div>

  </div> 


  )
}