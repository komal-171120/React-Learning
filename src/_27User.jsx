import React from 'react'
import { useParams } from 'react-router-dom'

export default function _27User() {
  let info = useParams();
  return (
    <div>
      <h2>This Is User Info Component </h2>
      <h3>user id is {info.id}</h3>
      <h3>user name is {info.name}</h3>
      {/* : = colun used for dynamic routing  */}
    </div>
  )
}

