import React from 'react'
import { useState } from 'react'
export default function _24CheckBox() {
    let[language , setlanguage] = useState([]);
    let handlecheckbox = (e)=>
    {
        let value = e.target.value; // get value of checkbox
        let checked = e.target.checked;// to check checkbox is checked or not
        if(checked)
        {    
            // here use spread operator to add new value in array
            setlanguage([...language , value])
        }  

        else
        {
            // here filter method is used to remove unchecked value from array
            setlanguage = (language.filter((lan)=>lan!= value)
            )
            
        }   
    }     
  return (
    <div>
      <form >
        <h3>
    Select programming language you know :
    <input type='checkbox' value = "C++" onChange={handlecheckbox}></input>C++
    <input type='checkbox' value = "Java" onChange={handlecheckbox}></input>Java
    <input type='checkbox' value = "Python" onChange={handlecheckbox}></input>Python
    <input type='checkbox' value = "JavaScript" onChange={handlecheckbox}></input>JavaScript
 </h3>
                                                   
    </form>
    {/* map method used to display array values */}
    {
    
        language.map((lang)=>
        
           <p>{lang}</p>)
    
}

<h2>
    your selected language is : {language.join(', ')}
</h2>
    </div>
  )
}

