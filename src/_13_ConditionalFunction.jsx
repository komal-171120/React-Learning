import React from 'react'
import { useState } from 'react'
export default function _13_ConditionalFunction() {
    let [isvisible , setVisible] = useState(true)
    let update= ()=>
    {
        setVisible(!isvisible);
    }
  return (
    <div>
        {
            isvisible?<h1>Hello Students....</h1>:<h1>Hello Guest...</h1>
        }
        {/* update is function if we are call with ()bracket */}
        <button onClick={()=>{update()}}>Click here to change</button>
    </div>
  )
}
