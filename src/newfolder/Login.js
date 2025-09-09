import React from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const Reg = () => {
  const navigate=useNavigate();
  const handlelogin=()=>{
    navigate("/Home",{state:{message:"hello Anand"}});
  }
  return (
    <div>
        <h1>Welcome to Login Page</h1>
        <form>
            <input type='text' name='name' placeholder='Enter the name:'></input>
            <button onclick={{handlelogin}}>Register</button>
        </form>
    </div>
  )
}

export default Login