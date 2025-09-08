import React, { Component } from 'react'

export default class _18_ComponentWillUnmount extends Component {
    componentDidMount()
    {
        document.addEventListener("keydown" , this.handleevent)
    }
    handleevent=(event)=>
    {
       console.log(`You press the key as ${event.key}`)
    }
// component will unmount used for remove event
// here .removeEventListner = use for remove event
    componentWillUnmount()
    {
        document.removeEventListener("keydown" , this.handleevent)
        console.log("Keydown Event Removed...")
    }
  render() {
    return (
      <div>
        Enter Here:<input type = "text"></input>
      </div>
    )
  }
}
