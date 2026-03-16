import './App.css'
import Nav from './Nav.jsx'
import AboutMe from './AboutMe.jsx'
import Projects from './Projects.jsx'
import Skills from './Skills.jsx'
import ContactMe from './ContactMe.jsx'
import Footer from './Footer.jsx'
import { createTheme, MantineProvider } from '@mantine/core';

const theme = createTheme({
  
});

function App() {
  // List of tabs to be shown in the nav bar
  // NOTE: does must create a div with an id the same as a tab for the navigating to work
  // e.g: About Me -> #about-me
  const tabsList = ["About Me","Projects", "Skills", "Contact Me"]
  // List of projects to be displayed in the Projects component

  return (
    <MantineProvider theme={theme}>
    <div className="flex flex-col justify-center items-center gap-12">
      <Nav tabsList={tabsList}></Nav>
          <AboutMe></AboutMe>
          <Projects></Projects>
          <Skills></Skills>
          <ContactMe></ContactMe>
      <Footer></Footer>
    </div>
    </MantineProvider>
  )
}

export default App
