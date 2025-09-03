import React, { useContext } from "react";
import { DataContext } from "./ContextApp";

const UserList = () => {
    const{data,loading,error}= useContext(DataContext)

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error:{error}</p>
  return (
    <div>
       <ul>
        {
            data.map((user)=>
            <li key={user.id}>{user.name}-{user.id}</li>
            )
        }
       </ul>
    </div>
  )
}

export default UserList
