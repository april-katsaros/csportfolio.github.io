import './App.css'
import Nav from './Nav.jsx'
import AboutMe from './AboutMe.jsx'

function App() {
  return (
    < div className="flex flex-col justify-center items-center">
      <Nav tabsList={["About Me", "Projects", "Skills", "Contact Me"]}></Nav>
      <AboutMe ></AboutMe>
    </div>
  )
}

export default App
