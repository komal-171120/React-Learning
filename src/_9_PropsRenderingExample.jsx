import React, { Component } from 'react'

export default class _9_PropsRenderingExample extends Component {
    render(){
  return(
    <div>
        <h3>Product Name : {this.props.product.prodName}</h3>
        <h3>Product Price : {this.props.product.price}</h3>
        {
          // here on browser print Product is Out of Stock this sentence
          // because in App.js add false so here print on browser false statement
            this.props.product.inStock?<h3>Hurry Up .... Product in Stock</h3>:<h3>Product is Out of Stock</h3>
        }
    </div>
  )
}
}
