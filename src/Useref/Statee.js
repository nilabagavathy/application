import React, { useState } from 'react'

const Statee = () => {
    const[num,setNum]=useState(6);
    const handleOut=()=>{
        setNum(num+1)
    }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick = {handleOut}>Submit</button>
    </div>
  )
}

export default Statee
