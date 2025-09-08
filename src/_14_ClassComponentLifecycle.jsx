import React, { Component } from "react";
export default class ClassComponent extends Component
{
    constructor()
    {
        super();
        console.log("this is constructor from class")
        this.state={"counter" : 10}
    }
    componentDidMount()
    {
        console.log("This is ComponentdidMount...")
        document.addEventListener("keydown",this.handleevent)
        
    }
    handleevent=(event)=>
    {
        console.log(`you press key as ${event.key}`)
    }
    render()
    {
        console.log("In render function")
        return(
            <div>
                <h1>Counter is {this.state.counter}</h1>
                Enter Name : <input  type="text" ></input><br></br>
                Enter City : <input type="text"></input>
                
            </div>
        )
    }
}
