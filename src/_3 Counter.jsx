import { Component } from "react";
class Counter extends Component{
    constructor()
    {
        super();
        this.state={"Counter" : 0}
    }

    Updatecounter=()=>
    {
        this.setState({"Counter" : 1})
    }

    render()
    {
        return(
            <div>
                <h1>Counter is {this.state.Counter} </h1>
                <button onClick={this.Updatecounter}>Update Counter </button>
                
            </div>
        )
    }
}
export default Counter ;