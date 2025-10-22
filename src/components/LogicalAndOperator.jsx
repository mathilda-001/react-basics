import React from 'react'

const logicalAndOperator = (props) => {
  return (
    <div>
      {props.brand && <p>{props.brand}</p>}
      <h3>{props.name}</h3>
      
    </div>
  )
}

export default logicalAndOperator;
