 import React, { Component } from 'react'
 
 export default class _7ConditionalRendering extends Component {
       constructor()
      {
           super();
           this.state={"isloggedin":true}
       }
       updatestatus=()=>
       {
        this.setState({"isloggedin":!this.state.isloggedin})
       }
   render() {
     return (
       <div>
        {/* html chya tag madhe js write karat aahe mahnun {} use kelet */}
        {
          // it is called conditional rendering 
          // with the help of conditional rendering we are useing toggle
           this.state.isloggedin?<h1>Welcome User....</h1>:<h1>Welcome Guest Please Login...</h1>
           
        }
        <button onClick={this.updatestatus}>Click here to Change status</button>

       </div>
     )
   }
 }
 


 // here we used !this.state.isologgedin = its change the output if true then output is false and 
        // if false then output is true .Its also known as Toggled .
        // Its work  same as Counter