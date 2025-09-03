  import { useEffect,useState} from "react";
   import $ from 'jquery';

  export default function ApiJqueryAjax(){

   const[users,setUsers]=useState([]);

   useEffect(()=>{
    $.ajax({
        method:"GET",
        url:"http://localhost:4000/getusers",
        success:function(response){
                     setUsers(response);
        }
    })
   },[])



    return(
        <div className="container-fluid">
            <h2>user Details</h2>
            <ol>
                {
                    users.map(user=>
                        <li key={user.UserId}>${user.UserId}</li>
                  )
                }
            </ol>
        </div>
    )
  }