import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
export default function _20UseEffectUpdate() {
   let[counter , setcounter]  =  useState(0);

   let updatecounter=()=>
   {
    setcounter(1)
   }

   useEffect(()=>
{
    console.log("Component is an mount Phase...");
    console.log("Component is in update phase...")
})

  return (
    <div>
  <h1>counter is {counter}</h1>
  <button onClick={updatecounter}>Click Here For Update Counter</button>
    </div>
  )
}
