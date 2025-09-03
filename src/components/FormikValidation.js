   import { Formik, useFormik } from "formik";


   export default function FormikValidation(){
   

    function VerifyUserDetails( userDetails)     // userDetails are coming from form elements
    {

        const errors={};


        if(userDetails.UserName==""){
            errors.UserName ="UserName Required"
        }
        if(userDetails.Age==""){
            errors.Age="Age Required";
        }
        if(userDetails.Email==""){
            errors.Email="Email Required"
        }
    
        return errors;
    }
        const formik=useFormik({
            initialValues:{
            UserName:'',
            Age:0,
            Email:'',
            },
     validate:VerifyUserDetails,
            onSubmit:values=>{
                alert(JSON.stringify(values))
            }
        })
     
    return(
       <div className="container-fluid">
        <form onSubmit={formik.handleSubmit}>
            <h2>Register User</h2>
            <dl>
                <dt>UserName</dt>
                <dd><input type="text" name="UserName" value={formik.values.UserName} onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.UserName}</dd>
                <dt>Age</dt>
                <dd><input type ="text" name="Age" value={formik.values.Age} onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.Age}</dd>
               <dt>Email</dt>
                <dd><input type="text" name="Email" value={formik.values.Email} onChange={formik.handleChange}/></dd>
                <dd className="text-danger">{formik.errors.Email}</dd>
            </dl>
            <button>Register</button>
        </form>

       </div>
       
        )
   }