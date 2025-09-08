 import React, { Component } from 'react'
 
 export default class PropsDemo extends Component {
   render() {
     return (
        // Props is a object 
        // App.js is a parrent
        // Props Demo is a child class
       <div>
        <h1> 1 . Props Concept</h1>
        <h2>Name is : {this.props.name}</h2>
        <h2> Age is : {this.props.age}</h2>
        <h2>emp id is :{this.props.emp.empid}</h2>
        <h2>emp salary is :{this.props.emp.salary}</h2>
       </div>
     )
   }
 }
 
