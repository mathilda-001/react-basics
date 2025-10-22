import React from 'react'
import students from '../utils/students';

const StudentListTwo = () => {
  return (
    <div className="studentList">
      {students.map((student) => {
        const {id, name, age, gender, state } = student;
        return (
          <div key={id}>
            <h2>{name}</h2>
            <p>{age}</p>
            <p>{gender}</p>
            <p>{state}</p>
          </div>
        );
      })}
    </div>
  );
}

export default StudentListTwo;
