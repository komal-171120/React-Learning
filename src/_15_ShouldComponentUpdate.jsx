import React, { Component } from 'react'

export default class _15_ShouldComponentUpdate extends Component {
  constructor()
    {
        super();
        this.state={"counter" : 0}
    }

    // should component update method = Asking you permission
    updatecounter=()=>
    {
        this.setState({"counter": this.state.counter+1})
    }

    shouldComponentUpdate()
    {
         console.log("Counter is "+this.state.counter)
         return true;
    }
    render()
    {
  return (
    <div>_
        <h1>Counter is {this.state.counter}</h1>
        <button onClick={this.updatecounter}>Click here update Counter</button>
    </div>
  )
  }
}
