import React from 'react'
import { useRef } from 'react';
import { useEffect } from 'react';
const Use = () => {
    const Reff = useRef();
    // useEffect(() => {
    //   Reff.current.focus()

    //  }, [])
    const handleUp=()=>
    {
        Reff.current.focus()
    }
    
  return (
    <div>
      <input type='text' name='name'  placeholder='Enter the Value'/>
      <button onClick={handleUp}>click here</button>
    </div>
  )
}

export default Use
