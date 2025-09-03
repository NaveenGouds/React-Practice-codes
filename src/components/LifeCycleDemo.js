  import React from "react";

 class SuccessComponent extends React.Component
 {
    componentDidMount(){
        alert('success Component will render');
    }
    componentWillUnmount(){
        alert('success component will unmount');
    }
    render(){
    return(
        <div>
            <h2>Login Success...</h2>

        </div>
    )
   }
}
 
    class ErrorComponent extends React.Component
    {
        componentDidMount(){
            alert('Erorr Component will render');
        }
        componentWillUnmount(){
            alert('Error component will unmount');
        }
    render(){
        return(
            <div>
                <h2>Invalid Login....</h2>
            </div>
        )
       }
 }
  export default class LifeCycleDemo extends React.Component
  {
    constructor(props){
        super(props);
        this.state={
            UserDetails:{
                UserName:'John_Nit',
                Password:'John@11'
            },

            formDeatils:{
                UserName:'',
                Password:'',
            },
          result:'', 
    } 
  
this.handleUserName=this.handleUserName.bind(this);
this.handlePassword=this.handlePassword.bind(this)
this.handleLoginClick=this.handleLoginClick.bind(this)
}
 
handleUserName(event){
    this.setState({
         formDeatils:{
            UserName:event.target.value,
            Password:this.state.formDeatils.Password
         }
    })
}
handlePassword(event){
    this.setState({
         formDeatils:{
            UserName:this.state.formDeatils.UserName,
            Password:event.target.value
         }
    })
}

    handleLoginClick(){
      if(this.state.formDeatils.UserName==this.state.UserDetails.UserName && this.state.formDeatils.Password==this.state.UserDetails.Password){
        this.setState({
            result:<SuccessComponent/>
        })
      }else{
      this.setState({
        result:<ErrorComponent/>
      })
      }


    }
    render(){
        return(
            <div className="container-fluid">
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" onChange={this.handleUserName}/></dd>
                    <dt>Password</dt>
                    <dd><input type="Password " onChange={this.handlePassword}/></dd>
                </dl>
                <button onClick={this.handleLoginClick}>Login</button>
            <div>
                {this.state.result}
            </div>
            </div>

        )
    }

  
 }
