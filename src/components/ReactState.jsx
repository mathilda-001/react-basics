import React from 'react'
import { useState } from 'react';

const ReactState = () => {
    const [count, setCount] = useState(0)
    const [color, setColor] = useState("red")

    const increament =() =>{
        setCount (count + 1)
    }
    const decrement =() =>{
        setCount (count - 1)
    }

    const colorBlue =() =>{
        setColor("blue")
    }
    const colorRed =() =>{
        setColor("red")
    }
  return (
    <div>
        <h3> Count : {count}</h3>
        <button  onClick={increament}>Increament</button>
        <button onClick={decrement}>Decrement</button>



        <h3> my favorite color is {color}!</h3>
        <button onClick={colorBlue}>Blue</button>
        <button onClick={colorRed}> Red</button>



    </div>
  )
}

export default ReactState;