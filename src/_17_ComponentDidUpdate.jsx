import React, { Component } from 'react'

export default class _17_ComponentDidUpdate extends Component {
    constructor()
    {
        super();
        this.state={"counter" :0}
    }

    updatecounter=()=>
    {
        this.setState({"counter" : 1})
    }

    // update predefined method
    componentDidUpdate(prevProps , prevState)
    {
        console.log("this is componentDidUpdate() method...")
        console.log("Before Updated Value is "+prevState.counter)
      
        if(this.state.counter<50)
        {
            this.setState({"counter":this.state.counter+1})
            console.log("updated counter is " + this.state.counter)
        }
    }
  render() {
    return (
      <div>
<h1>Counter is {this.state.counter}</h1>
<button onClick={this.updatecounter}>Click here update</button>
      </div>
    )
  }
}
