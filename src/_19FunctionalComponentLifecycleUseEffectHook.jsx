 import React, { useEffect } from 'react'
 
 export default function _19FunctionalComponentLifecycleUseEffectHook() {
    useEffect(()=>
    {
        let ele = document.getElementById("head")
        ele.style.color="red";
        ele.style.backgroundColor="yellow";
        ele.innerText = "This is DOM Manipulation";

        //  second element properties
        let element = document.getElementById("head1")
        element.style.color= "green";
        element.style.backgroundColor = "pink";
        element.innerHTML = "This is Second  DOM Manipulation Example"
    })
   return (
     <div>
        <h1 id = "head">This is Example OF Use Effect (Mount Phase)</h1>
        <h2 id ="head1"> This is Second Sentence</h2>
     </div>
   )
 }
 