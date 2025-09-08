import { Component } from "react";
class StateDemo extends Component
{           
    constructor()
    {
        super();
        this.state={"name" :"Komal", "age" : 25}
    }

    updatenameAndAge=()=>
    {
        this.setState ({"name" : "Adii" , "age" : 26})
    } 
    render()
    {
        return(
            // here using js Object Concept
            // so in a constructor used key :value object concept
            <div>
                <h1>State Object is used to store data </h1>
                <h2>name is {this.state.name}</h2>
                <h2>Age is {this.state.age}</h2>
                {/* here create button for update name and age */} 
                <button onClick={this.updatenameAndAge}>Click here to update name</button>
                
            
            </div>
        )
    }
}
export default StateDemo;