import { Formik, useFormik } from "formik";


export default function FormikMultipleValidation()
{

 function VerifyUserDetails( userDetails)     // userDetails are coming from form elements
 {

     const errors={};


     if(userDetails.UserName==""){
         errors.UserName ="UserName Required"
            }else
            if(userDetails.UserName.length<4){
                errors.UserName="Name to short..."
            }else 
            if(userDetails.UserName.length>10){
                errors.UserName="Name too long..."
            }

//validating Age

     if(userDetails.Age==""){
         errors.Age="Age Required";
     }
//validating Email
     if(userDetails.Email==""){
         errors.Email="Email Required";
     }else if(userDetails.Email.indexOf("@")<=2){
        errors.Email="Invalid Email.."
     }
// validating Mobile

     if (userDetails.Mobile==""){
        errors.Mobile="Mobile number Required";
     }else
     if(userDetails.Moblie.match(/\+91\d{10}/)){
        errors.Mobile="";
     }else{
        errors.Mobile=" Invaid Mobile"
     }

     return errors;
 
}
     const formik=useFormik({
         initialValues:{
         UserName:'',
         Age:0,
         Email:'',
         Mobile:'',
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
            <dt>Mobile</dt>
            <dd><input type="text"  name="Mobile"onChange={formik.handleChange} value={formik.values.Mobile}/></dd>
         <dd className="text-danger">{formik.errors.Mobile}</dd>
         </dl>
         <button>Register</button>
     </form>

    </div>
    
     )
}