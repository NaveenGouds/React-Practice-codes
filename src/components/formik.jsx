
import React from "react";
import { useFormik } from "formik";

export default function FormikVldtn(){
    
    function verifyDetails(userDetails){

        const errors={};

        if(userDetails.UserName==""){
            errors.UserName="Name required"
        }else if(userDetails.UserName.length<4){
            errors.UserName="Name too short...."
        }else if(userDetails.UserName.length>10){
            errors.UserName="Name too long...."
        }

        if(userDetails.Password==""){
            errors.Password="Password Required"
        }
        
        if(userDetails.Email==""){
            errors.Email="Email Required"
        }else if(userDetails.Email.indexOf("@")<=2){
        errors.Email="Invalid Email.."
     }
      return errors;
    }
    const formik=useFormik({
        initialValues:{
            UserName:'',
            Password:'',
            Email:'',
        },
        validate:verifyDetails,
        onSubmit:values=>{
         alert(JSON.stringify(values))
        }
    })
    return(
        <div className="conatiner-fluid">
          <form onSubmit={formik.handleSubmit}>
            <h2>User Details</h2>
          <dl>
                <dt>UserName</dt>
                <dd><input type="text" name="UserName" values={formik.values.UserName} onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.UserName}</dd>
                <dd></dd>
                <dt>Password</dt>
                <dd><input type="text" name="Password" values={formik.values.Password} onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.Password}</dd>
                <dt>Email</dt>
                <dd><input type="text" name="Email" values={formik.values.Email} onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.Email}</dd>
            </dl>
            <button>Submit</button>
          </form>
        </div>
    )
}