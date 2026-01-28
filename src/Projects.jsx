import 'react-slideshow-image/dist/styles.css';
import { Slide } from "react-slideshow-image";

function Projects({projectsList}) {
  const projects = projectsList.map(project => {
    return (
      <div className="m-8 p-8 bg-slate-800 rounded-2xl h-128 drop-shadow-xl/50">
        <h3 className="text-3xl">{project.title}</h3>
        <p>{project.description}</p>
        <a href={project.link} target="_blank">{project.link}</a>
      </div>
    )
  });

  return (
    <div id="projects" className="w-8/10 scroll-mt-48 md:scroll-mt-32">
      <h3 className="text-2xl">Projects</h3>
      <Slide 
        slidesToScroll={1}
        slidesToShow={1}
        infinite={true}
        arrows={true}
        autoplay={true}
        canSwipe={true}
        duration={5000}
      >
        {projects}
      </Slide>  
    </div>
  );
};

export default Projects;