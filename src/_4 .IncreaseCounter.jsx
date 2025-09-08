import { Component } from "react";
class IncreaseCounter extends Component{
    constructor()
    {
        super();
        this.state = {"counter" : 0}
    }
      
    UpdateCounter=()=>
    {
        this.setState({"counter" :this.state.counter+1})
        
    }
    render()
    {
        return(
            <div>
                <h2>Counter is {this.state.counter} </h2>
                <button onClick={this.UpdateCounter}>Increase Counter</button>
            </div>
        )
    }
}

export default IncreaseCounter;