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
      <ProjectCard
        key={project.title}
        title={project.title}
        image={Object.values(project.image)}
        description={project.description}
        tagList={project.tags}
        link={project.link}
      ></ProjectCard>
    )
  });

  return (
    <>
      <h3 className="text-2xl">Projects</h3>
      <div id="projects" className="flex flex-row flex-wrap place-content-center gap-x-12 w-8/10 scroll-mt-48 md:scroll-mt-32">
        { projectCards }
      </div>
    </>
  );
};

export default Projects;