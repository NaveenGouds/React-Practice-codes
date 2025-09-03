
import React,{useState,useEffect} from "react";

export function AddData(){
 const[data,setData]=useState([]);
 const[addTodo,setaddTodo]=useState('');

     useEffect(()=>{
     fetch('https://jsonplaceholder.typicode.com/todos')
     .then(res => res.json())
     .then(data=>setData(data))
    },[])
 
    function handleAddTodo(){
            if(addTodo.trim()!==""){
               
                const newTodo={
                    userId:1,
                    id:data.length+1,
                    title:addTodo,
                    completed:false
                }
                setData([...data,newTodo]);
                setaddTodo('');

            }
    }

    return(
        <>
        <input type="text"  value={addTodo} onChange={(e)=>setaddTodo(e.target.value)} placeholder="Add todo here..."/>
        <button onClick={handleAddTodo} >AddData</button>
        <ul>
            {
                data.map((item,index)=>
                    <li key={index}>{item.title}</li>
                )
            }
        </ul>
        </>
    )
}
