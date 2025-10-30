import { Link, Outlet } from "react-router-dom";

const Projects = () => {
  return (
    <div>
      <h1>PROJECT PAGE</h1>
      <nav>
        <Link to="/projects/bikes">Bikes</Link>
        <Link to="/projects/cars">Car</Link>
      </nav>
      <Outlet/>
    </div>
  );
};

export default Projects;
