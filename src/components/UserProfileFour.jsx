import React from 'react'

const UserProfileFour = ({name,age, ...rest}) => {
  return (
    <div>
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Location:{rest.location}</p>
      <p>Gender:{rest.gender}</p>
    </div>
  );
}

export default UserProfileFour
