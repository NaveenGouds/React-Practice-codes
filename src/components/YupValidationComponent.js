 import { ErrorMessage, Field, Formik, useFormik,Form} from "formik"
 import * as yup from 'yup';

export default function YupValidationComponent()
{
    return(
        <div className="conatiner-fluid">
        <h2> Register User</h2>
        <Formik initialValues={
            {
                UserName:'',
                Email:'',
                Age:'',
                City:''
            }
        }
        
         validationSchema={
                yup.object({
                   UserName:yup.string().min(4,'Name too Short') .max(10,'Name too long').required('Name required'),
                   Email:yup.string().email('InvalidEmail').required('Email required'),
                    Age:yup.number().required('Age Required'),
                    City:yup.string()
                })
            
         }
         
         onSubmit={
            values=>{
                alert(JSON.stringify(values))
            }
         }
        >
            <Form>
                {
                  <div className="container-fluid">
                    <dl>
                    <dt>User Name</dt>
                    <dd><Field type="text" name="UserName"></Field></dd>
                    <dd className="text-danger">
                     <ErrorMessage  name="UserName"></ErrorMessage>
                     </dd>
                    <dt>Email</dt>
                    <dd><Field type="text" name="Email"></Field></dd>
                   <dd className="text-danger">
                    <ErrorMessage name="Email" ></ErrorMessage>
                    </dd>
                    <dt>Age</dt>
                    <dd><Field type="text" name="Age"></Field></dd>
                    <dd className="text-danger">
                        <ErrorMessage name="Age" ></ErrorMessage>
                    </dd>
                    <dt>City</dt>
                    <dd>
                        <Field as="select" name="City">
                    <option>Delhi</option>
                    <option>Hyderbad</option>
                     <option>Chennai</option>
                       </Field>
                       </dd>
                  </dl> 
                  <button> Register</button> 
                  </div>
                }
            </Form>
        </Formik>
        </div>
    )
}