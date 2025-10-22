import React from 'react'

const UserProfileTwo = (props) => {
  return (
    <div>
      <h3>Name: {props.userInfo.name}</h3>
      <p>Age: {props.userInfo.age}</p>
      <p>Location: {props.userInfo.location}</p>
      
    </div>
  )
}

export default UserProfileTwo
