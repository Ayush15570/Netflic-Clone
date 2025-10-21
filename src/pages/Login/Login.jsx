import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/assets/logo.png'
import { login,logout,signup } from '../../FireBase'
function Login() {

  const[signState,setsignState] = useState("Sign In")
  const[name,setName] = useState("");
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")

  const user_auth = async(e) => {
   e.preventDefault();

    if(signState==="Sign In"){
      await login(email,password)
    }else{
      await signup(name,email,password)
    }
  }
  return (
    <div className='login'>
             <img src={logo} className='login-logo' alt="" />
             <div className="login-form">
                <h1>{signState}</h1>
                <form >
                    {signState==="Sign Up"?<input 
                    value={name} onChange={(e)=>{setName(e.target.value)}}  type="text" 
                    placeholder='Your name' />:<></>}
                    
                    <input type="email" 
                     value={email} onChange={(e)=>{setEmail(e.target.value)}}  placeholder='Email' />
                    <input type="password"
                    value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder='password' />
                    <button onClick={user_auth} type='submit'>{signState}</button>
                    <div className="form-help">
                        <div className="remember">
                            <input type="checkbox" />
                            <label htmlFor=''>Remember Me</label>
                        </div>
                        <p>Need Help?</p>
                    </div>
                </form>

                <div className="form-switch">
                    {signState==="Sign In"? <p>New to Netflix? <span 
                    onClick={()=>{setsignState("Sign Up")}}>Sign Up Now</span></p>:
                     <p>Already have an account? <span
                      onClick={()=>{setsignState("Sign In")}}>Sign in Now</span></p>}
                   
                   
                </div>
             </div>
      
    </div>
  )
}

export default Login
