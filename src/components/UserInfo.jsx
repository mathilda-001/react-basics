import { useUser } from "../contexts/userContext"


const UserInfo = () => {
  const {user } = useUser()
  return (
    <div>
      <h3>{user.firstName} {user.lastName}</h3>
      <p> Age: {user.age}</p>
      <p> Location :{user.location}</p>
      
    </div>
  )
}

export default UserInfo
