import axios from 'axios'
import React,{useEffect,useState}from 'react'


const Get =()=>{
  const[name,setName]=useState([])
  const[user,setUser]=useState('')

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users/').then((res)=>{
    console.log("The object" ,res.data)
    setName(res.data)
  })
},[])

const handleChange=(e)=>{
    setUser(e.target.value)
  }

  const handlePost=()=>{
    axios.post('https://jsonplaceholder.typicode.com/users/',{name:user}).then((res)=>{
        setName([...name,res.data])
    })}

    const handlePut=()=>{
      axios.put('https://jsonplaceholder.typicode.com/users/1',{name:user}).then((res)=>{
      setName(res.data)
      })

    }

    const handleDelete=()=>{
      axios.delete('https://jsonplaceholder.typicode.com/users/1').then((res)=>{
        setName(res.data)
    })
 

return (
    <div>
        {name.map((value,index)=>(
        <li key={index}>{value.name}</li>
        ))}
    

        <input type='text' value={user} placeholder='Enter the name'  onChange={handleChange}></input>
        <button onClick={handlePost}>Post</button>
        <button onClick={handlePut} >Update</button>
        <button onClick={handleDelete} >Delete</button>

    </div>
)
} }
export default Get