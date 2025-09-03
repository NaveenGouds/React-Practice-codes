import React,{useState} from "react";
import { useFormik } from "formik";
import { Link,useNavigate } from "react-router-dom";


export function RoutingRegister(){

    const[users,setUsers]= useState([{UserId:'', UserName:'', Password:'', Email:'', Mobile:''}])
    const [userError,setUserError]=useState('');
    
    const navigate = useNavigate();

    const formik = useFormik({
        intialValuues:{
            UserId:"",
            Username:"",
            Password:"",
            Email:"",
            Mobile:""
        }
    })
    return(
        <div className="container-fluid">
            <dl>
                <dt>UserId</dt>
                <dd><input type="text" name="UserId"  onChange={formik.handleChange}/></dd>
                <dt>Username</dt>
                <dd><input type="text" name="Username" onChange={formik.handleChange} /></dd>
                <dt>Password</dt>
                <dd><input type="text" name="Password" onChange={formik.handleChange} /></dd>
                <dt>Email</dt>
                <dd><input type="email" name="Email" onChange={formik.handleChange} /></dd>
                <dt>Mobile</dt>
                <dd><input type="number" name="Mobile" onChange={formik.handleChange} /></dd>
            </dl>
           <button className="btn btn-dark">Register</button>
           <p>Existing User ? <Link to='/login'>Login</Link></p>
        </div>
    )
}
