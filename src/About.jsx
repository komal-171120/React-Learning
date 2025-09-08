import React from 'react'
import { useNavigate } from 'react-router-dom';
export default function About() {
  let navigate = useNavigate();
  return (
    <div>
        <h1>This is About Us Page...</h1>
        <button onClick={()=>{navigate("/home")}}>Go Back To Home Page...</button>
    </div>
  )
}



