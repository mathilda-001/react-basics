import { useParams } from "react-router-dom"

const Info = () => {

  const {firstName} = useParams()
  return (
    <div>
      <p>Hello, {firstName}!</p>
      
    </div>
  )
}

export default Info
