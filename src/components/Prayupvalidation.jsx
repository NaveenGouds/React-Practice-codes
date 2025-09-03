
import React from "react";
import { useFormik } from "formik";
import *  as yup from 'yup';
 

export default function PraYupVld(){
    const formik=useFormik({
        initialValues:{
            UserName:'',
            Password:'',
            Email:''
        },
        validationSchema:yup.object({
            UserName:yup.string()
            .required('User Name Required')
            .min(4,'Name too short...')
            .max(10,'Name too long...'),

            Password:yup.string()
            .required('Password Required'),

            Email:yup.string()
            .required('Email Required')
            .email('Invalid Email')
           
        }),
        onSubmit:values=>{
            alert(JSON.stringify(values));
        }

    })
    return(
        <div className="conatiner-fluid">
            <form onSubmit={formik.handleSubmit}>
                <h2>Register</h2>
                <dl>
                    <dt>UserName</dt>
                    <dd><input type=" text"  {...formik.getFieldProps("UserName")}/></dd>
                    <dd className="text-danger">{formik.errors.UserName}</dd>
                    <dt>Password</dt>
                    <dd><input type=" text" {...formik.getFieldProps("Password")}/></dd>
                    <dd className="text-danger">{formik.errors.Password}</dd>
                    <dt>Email</dt>
                    <dd><input type=" text" {...formik.getFieldProps("Email")}/></dd>
                    <dd className="text-danger">{formik.errors.Email}</dd>
                </dl>
                <button>Register</button>
            </form>

        </div>
    )
}