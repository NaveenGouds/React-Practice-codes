import React from "react";
import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { useFormik } from "formik";


export function RoutingLogin(){

    const[users,setUser]=useState([{UserId:'Naveen', UserName:'', Password:'naveen@123', Email:'', Mobile:''}]);
    const [userError, setUserError] = useState('');

    const navigate = useNavigate();
    
       const formik = useFormik({
        initialValues:{
            UserId:'',
            Password:''
        },
        onSubmit:(values)=>{
        for(var user of users){
            let details=users.find(item=>item.UserId === values.UserId);
            if(details.Password===values.Password){
                navigate('/Main')
            }else{
            setUserError("Invalid Credentials")
            }
        }
        }
       })

    return(
        <div className="conatiner-fluid">
            <h3>User Login</h3>
          <form onSubmit={ formik.handleSubmit}>
          <dl>
            <dt>UserId</dt>
            <dd><input type="text" name="UserId" onChange={formik.handleChange}/></dd>
            <dt>Password</dt>
            <dd><input type="text" name="Password" onChange={formik.handleChange}/></dd>
           </dl>
           <button className="btn btn-primary">Login</button>
           </form>
            <Link to ='/register' >New User ? Register</Link>
            <p className="text-danger">{userError}</p>
        </div>
    )
}