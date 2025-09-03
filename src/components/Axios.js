
import axios from "axios";
import { useState,useEffect } from "react";

export default function  Axios(){
    const[users,setUsers] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:4000/getusers")
        .then(function(response){
            setUsers(response.data);
        }).catch(function(ex){
            console.log(ex)
        })
    },[])
    return(
        <div className="conatiner-fluid">
           <h2>users</h2>
           <ol>
        {
            users.map(user=>
                <li key={user.UserId}>{user.UserId}</li>
                )
        }
           </ol>
        </div>
    )
}