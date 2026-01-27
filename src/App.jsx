import './App.css'
import Nav from './Nav.jsx'
import AboutMe from './AboutMe.jsx'
import Projects from './Projects.jsx'

function App() {
  return (
    <div className="flex flex-col justify-center items-center">
      <Nav tabsList={["About Me", "Projects", "Skills", "Contact Me"]}></Nav>
      <AboutMe></AboutMe>
      <Projects></Projects>
    </div>
  )
}

export default App
