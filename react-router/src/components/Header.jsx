import { NavLink, Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="container header-contents">
        <div className="logo">
          <h2>Logo</h2>
        </div>
        <nav>
          <NavLink
            to="/"
            style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
          >
            Contact
          </NavLink>
          <NavLink
            to="/projects"
            style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
          >
            projects
          </NavLink>
          <NavLink
            to="/students"
            style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
          >
            Students
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
