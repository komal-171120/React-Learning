import React from 'react'
import { useState } from 'react'
export default function _23FormHandling() {
let[name , setname] = useState(' ');
let[lastname,setLastname] = useState( ' ');
let [Color,setColor] = useState(' ');
let[gender , setgender]=useState(' ');

 

let handlegenderchange = (e)=>
  {
    setgender(e.target.value)
  } 
  return (
    <div>
        <form>
         <h3> Enter firstName : <input type='text' 
            onChange={(event)=>{
                setname( event.target.value

                )
                }}></input>
   
<br></br>
<br></br>
                Enter Last Name : <input type = 'text'
                onChange={(event)=>
                {
                     setLastname(event.target.value)
                }
                }></input>

                <br></br>
                <br></br>
                Select your Favourite Color :
                <select onChange={(e)=>{setColor(e.target.value)}}> 
                    <option> Select Color</option>
                    <option value="purple">Purple</option>
                    <option  value="Black">Black</option>
                    <option value="Orange">Orange</option>
                </select>

                <br></br>
                <br></br>
                {/* radio button */}
                select gender :
                <input type='radio' value="female" name='gender'onChange={handlegenderchange}></input>Female
               <input type='radio' value = "male" name='gender'onChange = {handlegenderchange}></input>Male
               <input type='radio' value = "other" name = 'gender'onChange={handlegenderchange}></input>Other
                


              
            </h3>
        </form>
        <h2>
       <p>Name is <strong>{name}</strong></p>
       <p>Last Name is <strong>{lastname}</strong></p>
       <p>Favourite Color is <strong>{Color}</strong></p>
       <p>Gender is <strong>{gender}</strong></p>
               
               </h2>
    </div>
  )
}
