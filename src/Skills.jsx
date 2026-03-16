import SkillCard from "./SkillCard";


function Skills() {
  // https://vite.dev/guide/features#glob-import
  const frontEndIcons = import.meta.glob('./assets/icons/front-end/*.svg');
  const backEndIcons = import.meta.glob('./assets/icons/back-end/*.svg');
  const deployment = import.meta.glob('./assets/icons/deployment/*.svg');
  const otherIcons = import.meta.glob('./assets/icons/other/*.svg');


const FRONT_END = {
  react: import('../public/icons/front-end/react.svg').default,
}

  const skillSets = [
    {
      title: "Front-end",
      icons: [
        {
          name: "html",
          image: "april-csportfolio/icons/front-end/html.svg"
        },
        {
          name: "css",
          image: "april-csportfolio/icons/front-end/css.svg"
        },
        {
          name: "javascript",
          image: "april-csportfolio/icons/front-end/js.svg"
        },
        {
          name: "react",
          image: "april-csportfolio/icons/front-end/react.svg"
        },
        {
          name: "vite",
          image: "april-csportfolio/icons/front-end/vite.svg"
        },
        {
          name: "jetpack compose",
          image: "april-csportfolio/icons/front-end/jetpack.svg"
        },
        {
          name: "avalonia",
          image: "april-csportfolio/icons/front-end/avalonia.svg"
        },
      ]
    },
    {
      title: "Back-end",
      icons: [
        {
          name: "bash",
          image: "april-csportfolio/icons/back-end/bash.svg"
        },
        {
          name: "C#",
          image: "april-csportfolio/icons/back-end/csharp.svg"
        },
        {
          name: "express",
          image: "april-csportfolio/icons/back-end/express.svg"
        },
        {
          name: "flask",
          image: "april-csportfolio/icons/back-end/flask.svg"
        },
        {
          name: "godot",
          image: "april-csportfolio/icons/back-end/godot.svg"
        },
        {
          name: "java",
          image: "april-csportfolio/icons/back-end/java.svg"
        },
        {
          name: "kotlin",
          image: "april-csportfolio/icons/back-end/kotlin.svg"
        },
        {
          name: "mongo",
          image: "april-csportfolio/icons/back-end/mongo.svg"
        },
        {
          name: "monogame",
          image: "april-csportfolio/icons/back-end/monogame.svg"
        },
        {
          name: "node",
          image: "april-csportfolio/icons/back-end/node.svg"
        },
        {
          name: "postgresql",
          image: "april-csportfolio/icons/back-end/postgresql.svg"
        },
        {
          name: "python",
          image: "april-csportfolio/icons/back-end/python.svg"
        },
        {
          name: "sql",
          image: "april-csportfolio/icons/back-end/sql.svg"
        },
      ]
    },
    {
      title: "Others",
      icons: [
        {
          name: "docker",
          image: "april-csportfolio/icons/deployment/docker.svg"
        },
        {
          name: "aws",
          image: "april-csportfolio/icons/deployment/aws.svg"
        },
        {
          name: "render",
          image: "april-csportfolio/icons/deployment/render.svg"
        },
        {
          name: "git",
          image: "april-csportfolio/icons/other/git.svg"
        },
        {
          name: "linux",
          image: "april-csportfolio/icons/other/linux.svg"
        },
      ]
    }
      
  ]

  const skills = skillSets.map(skillSet => {
    return (
      <SkillCard
      title={skillSet.title}
      iconList={skillSet.icons}
    ></SkillCard>
    );
  })
    return (
      <div id="skills" className="w-7/10 scroll-mt-48 md:scroll-mt-32">
        <h3 className="text-2xl">Skills</h3>
        <div className="flex flex-row flex-wrap place-content-center gap-x-12">
          {skills}
        </div>
      </div>
    );
}

export default Skills;