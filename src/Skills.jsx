import SkillCard from "./SkillCard";

function Skills() {
  // https://vite.dev/guide/features#glob-import
  const frontEndIcons = import.meta.glob('./assets/icons/front-end/*.svg');
  const backEndIcons = import.meta.glob('./assets/icons/back-end/*.svg');
  const deployment = import.meta.glob('./assets/icons/deployment/*.svg');
  const otherIcons = import.meta.glob('./assets/icons/other/*.svg');


  const skillSets = [
    {
      title: "Front-end",
      icons: [
        "Bleh"
      ]
    },
    {
      title: "Back-end",
      icons: [
        "BLEH"
      ]
    },
    {
      title: "Languages",
      icons: [
        "AFNOIEU"
      ]
    },
    {
      title: "Soft skills",
      icons: [
        "IBIRJ"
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
        {skills}
      </div>
    );
}

export default Skills;