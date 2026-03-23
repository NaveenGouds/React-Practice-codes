import React,{useEffect, useState} from 'react'
import axios from 'axios';

function SearchFilter() {
const[data,setData]=useState([]);
const[searchitem,setSearchItem]=useState("");
useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
     .then(response=>{
      setData(response.data)
     })
     .catch(error=>{
         console.error("Error in fetching Data",error)
     })
   },[]);

   const FilterdData = data.filter(user=>
         user.name.toLowerCase().includes(searchitem.toLowerCase()) ||
         user.email.toLowerCase().includes(searchitem.toLowerCase()) ||
         user.username.toLowerCase().includes(searchitem.toLowerCase()) ||
         user.id.toString().includes(searchitem.toLowerCase()) ||
         user.address.city.toLowerCase().includes(searchitem.toLowerCase()) 
     );
  return (
    <div>
        <h2>Searching and Filtering api data</h2>
       Search Here: <input type="text" value={searchitem} onChange={(e)=>setSearchItem(e.target.value)}/>
     <table className='table table-hover'>
        <thead>
          <tr>
          <th>Id</th>
            <th>Name</th>
            <th>UserName</th>
            <th>Email</th>
            <th>Adress</th>
          </tr>
        </thead>
        <tbody>
         
            {
                FilterdData.map((item,index)=>{
                 return  <tr key={index}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.username}</td>
                        <td>{item.email}</td>
                        <td>{item.address.city}</td>
                    </tr>
                })
            }
          
        </tbody>
     </table>
    </div>
  )
}

export default SearchFilter

