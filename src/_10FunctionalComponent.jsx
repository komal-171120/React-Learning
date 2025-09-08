import React, { useState } from 'react'

export default function _10FunctionalComponent() {

   let [name , setName] =  useState("Meena");
  let [age,setAge]= useState(24);

  let updateName=()=>
  {
    setName("Ajay")
  }

  let updateAge=()=>
  {
    setAge(26)
  }
  return (
    <div>
      <h2>My First Functional Component</h2>
      <h2>Name is {name}</h2>
      <h2>Age is {age}</h2>

      <button onClick={updateName}>Click Here To Update Name</button>
      <br></br>
      <br></br>
      <button onClick={updateAge}>Click Here To Update Age</button>
    </div>
  )
}
