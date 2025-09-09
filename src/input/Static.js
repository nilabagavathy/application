import { Button } from '@mui/material';
import React, { useState } from 'react'

function Static() {
    const [user,setUser]=useState("nila");
    const handleUp=()=>{
        alert(user)
      }
      const handleChange=(e)=>{
        setUser(e.target.value)
      }
  return (
    <div>
      {user}
      <input type='text' value={user} name='name' placeholder='Enter' onChange={handleChange}></input>
      <Button onClick={handleUp}>On</Button>
      <select >
        <option>react</option>
        <option>java</option>
        <option>daa</option>


        </select>
     

    </div>
  )
}

export default Static

