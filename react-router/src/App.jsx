import { Routes, Route } from "react-router-dom"
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Projects from "./pages/projects/Projects";
import "./App.css"
import Header from "./components/Header";
import CarProducts from "./components/CarProducts";
import BikesProducts from "./components/BikesProducts";
import Students from "./pages/students/Students";
import Student from "./pages/students/[slug]/Student";

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element ={<Home/>}/>
      <Route path="/about" element ={<About/>}/>
      <Route path="/contact" element ={<Contact/>}/>
      <Route path="/projects" element ={<Projects/>}>
      <Route path="/projects/cars" element ={<CarProducts/>}/>
      <Route path="/projects/bikes" element ={<BikesProducts/>}/>
      </Route>
      <Route path="/students" element = {<Students/>}/>
      <Route path="/students/:slug" element = {<Student/>}/>
    </Routes>

    </>




  )
}

export default App;
