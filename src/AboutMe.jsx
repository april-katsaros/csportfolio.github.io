// // import profilePic from './assets/profilePic.webp';
import gitlab from './assets/icons/links/gitlab.svg';
import github from './assets/icons/links/github.svg';
import linkedin from './assets/icons/links/linkedin.svg';

function AboutMe() {


  return (
  <div id="about-me" className="scroll-mt-48 md:scroll-mt-32">
    <h1 className="text-6xl font-[Inter] m-8 text-center">April Katsaros</h1>
    <h2 className="text-5xl font-[Inter] text-center">Full-Stack Developer</h2>
    {/* https://medium.com/@replynamanjain/tailwind-css-targeting-child-elements-b60c0ca11652 */}
    <div className="flex flex-row place-content-center [&_a]:m-6">
      <a href="https://gitlab.com/april.katsaros" target="_blank"><img src={gitlab} alt="gitlab" className="w-10"/></a>
      <a href="https://github.com/april-katsaros" target="_blank"><img src={github} alt="github" className="w-10"/></a>
      <a href="https://www.linkedin.com/in/april-katsaros-9aa02a294/" target="_blank"><img src={linkedin} alt="github" className="w-10"/></a>
    </div>
    <p className="md:mx-42 text-center">
      Hello! I am a passionate full-stack developer who is eager to learn and improve my skills through challenging, enriching experiences.
      When I'm not coding, you can find me playing or developing games, creating art (3D modeling, pixel art, traditional art), or crocheting!
    </p>
    {/* <img src={profilePic} alt="April's profile picture" className="rounded-4xl w-48"/> */}
  </div>
  );
}

export default AboutMe