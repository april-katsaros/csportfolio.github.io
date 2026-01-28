import './App.css'
import Nav from './Nav.jsx'
import AboutMe from './AboutMe.jsx'
import Projects from './Projects.jsx'
import Skills from './Skills.jsx'
import ContactMe from './ContactMe.jsx'
import Footer from './Footer.jsx'

function App() {
  // List of tabs to be shown in the nav bar
  // NOTE: does must create a div with an id the same as a tab for the navigating to work
  // e.g: About Me -> #about-me
  const tabsList = ["About Me","Projects", "Skills", "Contact Me"]
  // List of projects to be displayed in the Projects component
  const projectsList =
            [
              {
                title: "Fireworks Simulator",
                description: "Bleh",
                tags: [
                  "C#",
                  "MonoGame",
                  ".NET"
                ],
                link: "https://github.com/april-katsaros/fireworks"
              },
              {
                title: "MTL Crime Visualizer",
                description: "Explore Montreal's crime data from 2020 to 2021 in an engaging and interactive way! Visualize incidents on a map or dive into the data with charts. Our web app is accessible from your phone, tablet and laptop.",
                tags: [
                  "HTML",
                  "CSS",
                  "JavaScript",
                  "Express.js",
                  "Node.js",
                  "React.js",
                  "MongoDB",
                  "Swagger API"
                ],
                link: "https://github.com/april-katsaros/mtl-crime"
              },
              {
                title: "Penguin Technologies",
                description: "An Avalonia-based project designed for an IT help desk company that incorporates Google Maps API for remote assistance.",
                tags: [
                  "C#",
                  ".NET",
                  "Avalonia",
                  "EF Core",
                  "Google Maps API"
                ],
                link: "https://github.com/april-katsaros/penguin-technologies"
              }
            ];
  return (
    <div className="flex flex-col justify-center items-center gap-12">
      <Nav tabsList={tabsList}></Nav>
          <AboutMe></AboutMe>
          <Projects projectsList={projectsList}></Projects>
          <Skills></Skills>
          <ContactMe></ContactMe>
      <Footer></Footer>
    </div>
  )
}

export default App
