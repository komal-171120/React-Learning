import React from 'react'
import { useState , useEffect } from 'react'
export default function _22Clock() {
let [timer,settimer] = useState(new Date().toLocaleTimeString());
    useEffect(()=>
    {
        let timerid = setInterval(()=>
        {
            settimer(new Date().toLocaleTimeString());
        },1000)

        return()=>
        {
            clearInterval(timerid);
            console.log("Now timer is cleared");
        }
    },[])
  return (
    <div>
        <h1>Timer is {timer}</h1>
      
    </div>
  )
}

// date is
