import React from 'react'

const Styling = () => {
  return (
    <div style={{backgroundColor:"lightblue",height:"50vh"}}>
        <div>
            <style>
            {`
            .head1{
             color:black;
             text-align:center;
             }
            `}
            </style>
            <h1 style={{style:"red",textAlign:"center",backgroundColor:"pink",color:"purple"}}>Welcome to SKCT</h1>
            <h1 className='head1'>HELLO IT-B</h1>
            <h1 className='head2'>hello hello</h1>
        </div>
      
    </div>
  )
}

export default Styling
