import { Component } from "react";

class ClassVariable extends Component
{
    a = 90;
    constructor()
    // its used for assign value to variable
    {
        super();
    }
    update =()=>
    {
        this.a = 98;
        console.log("updated value of a is " + this.a);
    }
    // update value show on console becoz react not supported to variable its called re-rendrering
    // Re-rendering means continuous value update
    // React not supporting to re-rendering
    
    render()
    {
        return(
            <div>
                <h2>hello</h2>
                <h1>Variable declaration Example</h1>
                <h2>Value Of a is {this.a}</h2>
                 <button onClick={this.update}>Click here update a</button>
            </div>
        )
    }
    
}
export default ClassVariable ;