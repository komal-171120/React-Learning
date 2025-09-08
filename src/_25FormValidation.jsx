import React from 'react'
import { useState } from 'react'
export default function _25FormValidation() {
    let[name , setname] = useState(' ');
    let[email , setemail] = useState(' ');
    let[contactno , setcontactno] = useState(' ');
    let[password , setpassword] = useState(' ');
    let[confirmpassword , setconfirmpassword] = useState(' ');      
    let[gender , setgender] = useState(' ');
    let [agree , setagree] = useState('');

    let validation=()=>
    {
        if(name== '' || email== '' || contactno== '' || password== '' || confirmpassword == '' || gender== ''  )
        {
            alert("All fields are mandatory..")
            return false;
        }     
        //         \s means space allowed 
        //   .test always write after condition
        else if(!/^[A-Za-z\s]{2,30}$/.test(name))
        
        {
            alert("Please Enter Alphabets in Name Field...")
            return false ;
        }
        //    \S = space not allowed
        //  ^ = showing starting
        //   $ = Showing Ending
        //  + = minimum 1 or more 
        else if(!/^\S+@\S+\.\S+$/.test(email))
        {
                  alert("please Enter Valid EmailId");
                  return false;
        }
        //  \d = only allowed digits
        else if(!/^\d{10}$/.test(contactno))
        {
                 alert("Please Enter 10 Digits contact no...")
                 return false;
        }
        
        else if(password.length<8 || password.length>13)
        {
            alert ("Please Enter Strong password minimum 8 & maximum 13 charaxters");
            return false;
        }

        else if(password != confirmpassword)
        {
             alert("Password and Confirm Password must be same...")
             return false;
        }

        else if(!agree)
        {
              alert("You must be agree with terms and conditions at the time of the registration.")
              return false;
        }
        else{
            return true;
        }
    }



   let register=(e)=>
   { 

    e.preventDefault();
     console.log(name + " " + email + " " + contactno + " " + password + " " + confirmpassword + " "+ gender + " " + agree);                
     if(validation())
    {
        alert("Registation Successfull...")
    }
    else
    {
        alert("Registation Failed..")
    }               
   }        


  return (
    <div>
      <h2>Form Validation Example</h2>
        {/* onsubmit event used for stop refreshing the page... */}
        <form onSubmit={register}>
            <h2>Registation Form</h2>
         <h3>
             Enter Name : <input type='text' onChange={(e)=>{setname(e.target.value)}}></input>
             <br></br>
             <br></br>
            Enter Email : <input type='text' onChange={(e)=>{setemail(e.target.value)}}></input>
            <br></br>
            <br></br>
            Enter ContactNo : <input type='number' onChange={(e)=>{setcontactno(e.target.value)}}></input>
            <br></br>
            <br></br>
            select gender:<input type='radio' value = "Female" name = "gender" onChange={(e)=>{setgender(e.target.value)}}></input>Female
            <br></br>
            <input type='radio' value = "male" name = "gender"
            onChange={(e)=>{setgender(e.target.value)}}></input>
            Male
            <br></br>
            <br></br>
            Enter Password : <input type='password'  onChange={(e)=>{setpassword(e.target.value)}}></input>
            <br></br>
            <br></br>
            Confirm Password : <input type='password'  onChange={(e)=>{setconfirmpassword(e.target.value)}}></input>  
            <br></br>
            <input type='checkbox' onChange={(e)=>{setagree(e.target.checked)}}></input>I agree all terms and co ditions
            <br></br>
            <br></br>
            
            <input type='submit' value = "register"></input>
            
        </h3>
        </form>
    </div>
  )
}
