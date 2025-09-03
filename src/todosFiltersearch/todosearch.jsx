import { data } from "jquery";
import React,{useState,useEffect} from "react";


export default function TodoSearch() {

  const [todoData,setTodoData]=useState([]);
  const[searchData,setSearchData]=useState('');

  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/todos')
    .then(res => res.json())
    .then(data=>setTodoData(data))
    console.log(data)
  },[]);

  let filterdData =  todoData.filter((item)=>item.title.toLowerCase().includes(searchData.toLowerCase()))

  return (
    <div>
      <h1>Todos Filter </h1>
      <input type="text" value={searchData} placeholder="searchTodos"  onChange={(e)=>setSearchData(e.target.value)} />
       <ul>
         {
           filterdData.map((item,index)=>(
            <div key={index}>
               <li>{item.title}</li>
              </div>
             
           ))
         }
         </ul>
    </div>
  );
}
