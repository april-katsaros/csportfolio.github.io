import './App.css'
import Nav from './Nav.jsx'
import AboutMe from './AboutMe.jsx'
import Projects from './Projects.jsx'
import Skills from './Skills.jsx'
import ContactMe from './ContactMe.jsx'
import Footer from './Footer.jsx'

function App() {
  return (
    <div className="flex flex-col justify-center items-center">
      <Nav tabsList={["About Me", "Projects", "Skills", "Contact Me"]}></Nav>
        <main className="flex flex-col justify-center items-center mx-8">
          <AboutMe></AboutMe>
          <Projects></Projects>
          <Skills></Skills>
          <ContactMe></ContactMe>
        </main>
      <Footer></Footer>
    </div>
  )
}

export default App
