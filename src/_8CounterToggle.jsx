import React, { Component } from 'react'

export default class _8CounterToggle extends Component {
    constructor()
    {
        super();
        this.state={"isloggedin":true}
    }

    updateName=()=>
    {
        this.setState({"isloggedin":!this.state.isloggedin});
    }
  render() {
    return (
      <div>
        <h2>Toggle Example</h2>
        {
            this.state.isloggedin?<h1>Ankita</h1>:<h1>Divya</h1>
        }
        <button onClick={this.updateName}>Click To Toggle</button>
      </div>
    )
  }
}
