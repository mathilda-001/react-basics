import React from 'react'

const ReactEvent = () => {
  const handleClick = () =>{
    alert("Hello world")
  }

  const shoot =(a) =>{
    alert(a);
  }
  return (
    <div>
      <button onClick={handleClick}>Click me</button>
      <button onClick={()  => shoot("Goal")}>Take a shoot</button>
      
    </div>
  )
}

export default ReactEvent
