
import React from "react";
import { useState } from "react";


    export function PracticeCrud(){
      const [data,setData]=useState([{id:1,name:"David",age:34} ]);
      const [id,setId]=useState('');
      const[name,setName]=useState('');
      const[age,setAge]=useState('');
      const[editIndex,setEditIndex]=useState(0);

      function handleAdd(){
          if(editIndex!==0){
            const newData = [...data];
            newData[editIndex - 1] ={id,name,age};
            setData(newData);
            setEditIndex(0);
          } else{
            setData([...data,{id,name,age}]);
          }
            setId('');
            setName('');
            setAge('');
          
      }
       function handleDelete(index){
             const flag = window.confirm('Are you sure want to Delete this item?')
             if(flag==true){
              const deleteItem = [...data];
              deleteItem.splice(index,1);
              setData(deleteItem);
             }
       }
       function handleEdit(id){
            const index = data.findIndex((item)=>item.id === id);
                 if(index !== -1) 
                setEditIndex(index + 1);
                const details = data[index];
                setId(details.id);
                setName(details.name);
                setAge(details.age);
               
       }
      return(
        <div>
          <h2>Crud Operations.</h2>
          <dl>
            <dt>Id</dt>
            <input type="text" value={id}  onChange={(e)=>setId(e.target.value)}/>
            <dt>Name</dt>
            <input type="text" value={name}  onChange={(e)=>setName(e.target.value)}/>
            <dt>Age</dt>
            <input type="text" value={age}  onChange={(e)=>setAge(e.target.value)}/>
          </dl>
          <button onClick={handleAdd}>{(editIndex !==0)?"Update":"Add"}</button>
          <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
             {
              data.map((item,index)=>(
              
                <tr key={index}>
                  <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>
                  <button onClick={()=>handleEdit(item.id)}>Edit</button>
                  <button onClick={()=>handleDelete(index)}>Delete</button>
                </td>
                </tr>
              ))
             }
            </tbody>
          </table>
        </div>
      )
    }
