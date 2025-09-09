import { Button } from '@mui/material';
import updateComponent from'./Hoc'

const Parent1 = ({num,handleOut}) => {
  return (
    <div>
      <h1>{num}</h1>
      <button onClick = {handleOut}>Submit</button>

    </div>
  )
}

export default updateComponent(Parent1)