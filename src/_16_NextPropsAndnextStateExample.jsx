import React, { Component } from 'react'

export default class _16_NextPropsAndnextStateExample extends Component {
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

    shouldComponentUpdate(nextProps,nextState)
    {
         console.log("Counter is "+this.state.counter)
         return true;
    }

    shouldComponentUpdate(prevProps , prevState)
    {
         console.log("Counter is "+prevState.counter)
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
