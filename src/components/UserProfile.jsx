import React from 'react'

const UserProfile = (props) => {
  return (
    <div>
      <h3> Name: {props.name}</h3>
      <p> Age: {props.age}</p>
      <p> location : {props.location}</p>
    </div>
  )
}

export default UserProfile
