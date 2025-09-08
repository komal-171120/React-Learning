import React from 'react'
import { useParams } from 'react-router-dom'

export default function _28Employee() {
    let detail = useParams();
  return (
    <div>
        <h3>This is Employee Component...</h3>
        <h3 style={{"color" : "green"}}> Employee id is  {detail.empid} & <strong style={{"color" : "orange"}}> Name is {detail.nm} </strong></h3>
    </div>
  )
}
