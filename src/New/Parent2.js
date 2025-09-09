import { Button } from '@mui/material';
import React,{ useState} from 'react'
import updateComponent from'./Hoc';

const Parent2 = ({num,handleOut}) => {
  return (
    <div>
      <h1>{num}</h1>
      <button onClick = {handleOut}>Submit</button>

    </div>
  )
}

export default updateComponent(Parent2)