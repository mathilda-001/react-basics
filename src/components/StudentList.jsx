import React from "react";
import students from "../utils/students";

const StudentList = () => {
  return (
    <div className="studentList">
      {students.map((student) => {
        return (
          <div key={student.id}>
            <h2>{student.name}</h2>
            <p>{student.age}</p>
            <p>{student.gender}</p>
            <p>{student.state}</p>
          </div>
        );
      })}
    </div>
  );
};

export default StudentList;
