import React from 'react'
import { useNavigate } from 'react-router-dom';
export default function Home() {
  let navigate = useNavigate();
  return (
     
    <div>
        
        <h1>This is home page...</h1>
        <button onClick={()=>{navigate("/about")}}>Click Here To Open AboutUs Page...</button>
    </div>
  )
}
