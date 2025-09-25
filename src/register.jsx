import {useReducer} from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register(){
const navigate = useNavigate()
  const reducer =(data,action)=>{
switch (action.type){
case 'user_name':
return {...data,name:action.payload}
case 'user_email':
return {...data,email:action.payload}
case 'user_password':
return {...data,password:action.payload}
default:
  return data;
}

  }
  const initial={name:"",email:"",password:""}

const [data,dispatch]=useReducer(reducer,initial)

const handleSubmit=(e)=>{
e.preventDefault()
navigate('/login')
localStorage.setItem('setemail',data.email)
localStorage.setItem('setpassword',data.password)
localStorage.setItem('setname',data.name)

}
return (<>

<h4>Please create a account</h4>
<form onSubmit={handleSubmit}>
<input type='text'
placeholder='User name'

onChange={(e)=>dispatch({type:'user_name',payload:e.target.value})} required/>


<input type='email' 
placeholder='email'

onChange={(e)=>dispatch({type:'user_email',payload:e.target.value})} required/>


<input type='password'
placeholder='password'

onChange={(e)=>dispatch({type:'user_password',payload:e.target.value})} required/>
<button type='submit' style={{color:"white",backgroundColor:"green",border:"none" , borderRadius:"5px"}}>Register</button>
</form>

</>
)
}