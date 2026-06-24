import React, {  useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios";
const LoginPopup = ({setShowLogin}) => {
    const {url,setToken}=useContext(StoreContext)
    const [currSatate,setCurrState]=useState("Login")
    const [data,setData]=useState({
        name:"",
        email:"",
        password:""
    })
    const onChangeHandler=(event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]:value}));
    }
    const onLogin=async(event)=>{
        event.preventDefault();
        let newUrl=url;
        if(currSatate==="Login"){
            newUrl+="/api/user/login"
        }
        else{
            newUrl+="/api/user/register"
        }
        const response=await axios.post(newUrl,data);
        if(response.data.sucess){
            setToken(response.data.token);
            localStorage.setItem("token",response.data.token);
            setShowLogin(false);
        }else{
            alert(response.data.message);
        }
    }
   
  return (
    
    <div className='login-popup'>
     <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currSatate}</h2>
            <img onClick={()=>{setShowLogin(false)}} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-input">
            {currSatate==="Login"?<></>: <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='your name' required />}
           
            <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='email' required />
            <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='password' required />
        </div>
        <button type='submit'>{currSatate==="Signup"?"Create Account":"Login"}</button>
        <div className="login-pop-condition">
            <input type="checkbox" />
            <p>By continuing,I agree to the terms of use and privacy policy.</p>
        </div>
        {currSatate==="Login"? <p>Create a new account? <span onClick={()=>setCurrState("Signup")}>Click here</span></p>:<p>Already have an account? <span onClick={()=>setCurrState("Login")}>Login here</span></p>}
       
        
     </form>
    </div>
  )
}

export default LoginPopup
