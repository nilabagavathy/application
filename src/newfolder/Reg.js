import React from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const Reg = () => {
  const navigate=useNavigate();
  const handlereg=()=>{
    navigate("/Login")
  }
  return (
    <div>
        <h1>Welcome to Register Page</h1>
        <form>
            <input type='text' name='name' placeholder='Enter the name:'></input>
            <button onclick={{handlereg}}>Register</button>
        </form>
    </div>
  )
}

export default Reg