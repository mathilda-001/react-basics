import students from "../../utils/studentsData";
import { Link } from "react-router-dom";

const Students = () => {
  return (
    <div className="students-container">
      {students.map((student) => {
        const { id,slug, name, gender } = student;
        return (
          <Link to={`/students/${slug}`} key={id}>
            <div  className="student">
              <h2> Name : {name}</h2>
              <p>Gender : {gender}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Students;
