
import { useState,useEffect } from "react";

export default function FormComponent(){
   
     const [users]=useState([
      {UserId:'john'},              
      {UserId:'john12'},
      {UserId:'david'},
      {UserId:'john_nit'}
    
    ]);
        const [usermsg,setUserMsg]=useState('');
        const [isUserValid,setUserValid]=useState(false);  //dynamically changing effects 
        const [pwdMsg,setpwdMsg]=useState('');
        const [capsStatus,setCapsStatus]=useState(false);
        const [cityMsg,setCityMsg]=useState('');
        const [userDetails,setUserDetails]=useState({UserId:'', Password:'',City:'',});


    function VerifyUserId(e){ 
        for(var user of users)
        {
            if(user.UserId==e.target.value){
              setUserMsg('User Id Taken-Try another');
              setUserValid(false);
               break;
            }else{
                setUserMsg('Username-Available');
                setUserValid(true);
            }  
        }
   }
      
     function HideUserMsg(e){
            setUserMsg('');
            }
     function VerifyPassword(e){
        if(e.target.value.match(/(?=.*[A-Z])\w{4,10}/)) 
        {
          setpwdMsg('Strong Password');
        }else{
            if(e.target.value.length<4){
                setpwdMsg('Poor Password');
            }else{
                setpwdMsg('Weak Password');
            }
        }
     }

     function HidePasswordMsg(e){
            setpwdMsg('');
            setCapsStatus('false');
        }


      function VerifyCaps(e){
                if(e.keyCode>=65 && e.keyCode<=90 || e.which>=65 && e.which<=90){
                    setCapsStatus(true);
                }else{
                    setCapsStatus(false);
                }
            }
   
     function VerifyCity(e){
            if(e.target.value=="notcity"){
            setCityMsg('Please select a city')
                }else{
                    setCityMsg('');
                }
            }
    function HandleUserChange(e){
        setUserDetails({
            UserId:e.target.value,
            Password:userDetails.Password,
            City:userDetails.City
        })
    }
    function HandlePasswordChange(e){
        setUserDetails({
            UserId:userDetails.UserId,
            Password:e.target.value,
            City:userDetails.City
        })
    }
    function RegisterClick(){
        alert(JSON.stringify(userDetails));
    }

    return(
       <div class="container-fluid">
        <h2>Register User</h2>
        <dl>
            <dt>UserId</dt>
            <dd><input type="text"  onChange={HandleUserChange} onBlur={HideUserMsg} onKeyUp={VerifyUserId} /></dd>
            <dd className={(isUserValid==true)?'text-success':'text-danger'}>{usermsg}</dd>
            <dt>Password</dt>
            <dd>
                <input type ="password"  onChange={HandlePasswordChange} onKeyPress={VerifyCaps} onBlur={HidePasswordMsg} onKeyUp={VerifyPassword}/>
            </dd>
            <dd>{pwdMsg}</dd>
            <dd className={(capsStatus==true)?'d-block':'d-none'}>
                <span className="text-warning"><span className="bi bi-exclamation-triangle">Caps ON</span></span>
            </dd>
            <dt>Your City</dt>
            <dd>
                <select onChange={VerifyCity}>
                    <option value="notcity">SelectYourCity</option>
                    <option value="hyd">Hyd</option>
                    <option value="delhi">Delhi</option>
                </select>
                <dd className="text-danger">{cityMsg}</dd>
            </dd>
        </dl>
        <button onClick={RegisterClick}> Register</button>
    </div>
    )
}
