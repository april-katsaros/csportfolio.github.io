// import profilePic from './assets/profilePic.webp';
import gitlab from './assets/gitlab.svg'
import github from './assets/github.svg'
import linkedin from './assets/linkedin.svg'

function AboutMe() {
  return (
  <div id="about-me" className="scroll-mt-48 md:scroll-mt-32">
    <h1 className="text-6xl m-8 font-[Roboto_Mono] text-center">April Katsaros</h1>
    <h2 className="text-4xl font-[Roboto_Mono] text-center">Full-Stack Developer</h2>
    {/* https://medium.com/@replynamanjain/tailwind-css-targeting-child-elements-b60c0ca11652 */}
    <div className="flex flex-row [&_a]:m-6">
      <a href="https://gitlab.com/april.katsaros"><img src={gitlab} alt="gitlab" className="w-10"/></a>
      <a href="https://github.com/april-katsaros"><img src={github} alt="github" className="w-10"/></a>
      <a href="https://www.linkedin.com/in/april-katsaros-9aa02a294/"><img src={linkedin} alt="github" className="w-10"/></a>
    </div>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    {/* <img src={profilePic} alt="April's profile picture" className="rounded-4xl w-48"/> */}
  </>
  );
}

export default AboutMe