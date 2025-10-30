import { useEffect, useState } from "react"

const ReactUseEffect = () => {
    const [count,setCount] = useState(0);
    const [counts, setcounts] = useState(0);
    const [calculation, setcalculation] = useState(0)

    useEffect(() =>{
        setTimeout (() =>{
            setCount((count) => count + 1)
        }, 1000)
    }, []);

    useEffect(() => {
      setcalculation (() => counts * 2) 
        
    }, [counts]);
    
  return (
    <div>
        <h1>i have rendered {count } times !</h1>
        <p>Count : {counts}</p>
        <button onClick={() => setcounts((c) => c + 1)}>+</button>
        <p>Calculation : {calculation}</p>

    </div>
  )
}

export default ReactUseEffect