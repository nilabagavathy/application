import React from 'react'

const Orderedlist = () => {
    const arr=["Soups","Salmon","Ham and Cheese","Toast","Egg Benedict","Chicken fry","Briyani","Pancakes","Desserts","cocktails"]
  return (
    <div>
      <h1>Hotel Menu</h1>
      <ol>
        {arr.map((value,index)=>(
            <li key={index}>{value}</li>
        ))}
      </ol>
      
    </div>
  )
}

export default Orderedlist
