import { useState } from "react"

const ReactForm = () => {
    const [name, setName] = useState("")

    const handleChange =(name) =>{
       setName (name.target.value) 
    }
    const handleSubmit = (e) =>{
        e.preventDefault();
        alert(`The name you entered was: ${name}`)
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
           <label htmlFor="name">Name</label> <br />
           <input type="text" value={name} onChange={handleChange} placeholder="Name" />
           <button>Submit</button>
        </form>

<p>your name is : {name}</p>

    </div>
  )
}

export default ReactForm