import  { useParams } from "react-router-dom"
import students from "../../../utils/studentsData"

const Student = () => {
  const { slug } = useParams()

  const studentInfo = students.find((student) => student.slug === slug)
  return (
    <div>
      <h2>Name : {studentInfo.name}</h2>
      <p>Age : {studentInfo.age}</p>
      <p>Gender : {studentInfo .gender}</p>
      <p>State : {studentInfo .state}</p>
      
    </div>
  )
}

export default Student
