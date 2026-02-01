import 'react-slideshow-image/dist/styles.css';
import { Slide } from "react-slideshow-image";
import ProjectCard from './ProjectCard';
import fireworks from './assets/fireworks.png'

function Projects() {
  const projectList =
            [
              {
                title: "Fireworks Simulator",
                description: "A MonoGame ",
                tags: [
                  "C#",
                  "MonoGame",
                  ".NET"
                ],
                image: {fireworks},
                link: "https://github.com/april-katsaros/fireworks"
              },
              {
                title: "MTL Crime Visualizer",
                description: "Explore Montreal's visualized crime data in an engaging and interactive way!",
                tags: [
                  "HTML5",
                  "CSS3",
                  "JavaScript",
                  "Express.js",
                  "Node.js",
                  "React.js",
                  "MongoDB",
                  "Swagger"
                ],
                image: {fireworks},
                link: "https://github.com/april-katsaros/mtl-crime"
              },
              {
                title: "Penguin Technologies",
                description: "An Avalonia-based project designed for an IT help desk company that incorporates Google Maps API for remote assistance.",
                tags: [
                  "C#",
                  ".NET",
                  "Avalonia",
                  "PostgreSQL",
                  "Npgsql",
                  "EF Core",
                  "Google Maps API"
                ],
                image: {fireworks},
                link: "https://github.com/april-katsaros/penguin-technologies"
              }
            ];

  const projectCards = projectList.map(project => {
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