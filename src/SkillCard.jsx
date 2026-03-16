function SkillCard({title, iconList}) {
  const icons = iconList.map(icon => {
    return (
      <img src={icon.image} alt={icon.name} className="w-8 h-8 m-2"/>
    )
  });
  return (
    <section className="bg-slate-800 rounded-2xl flex max-w-64 h-82 my-12 drop-shadow-xl/50">
      <h4 className="text-xl">{title}</h4>
      <div className="flex flex-wrap">
        {icons}
      </div>
    </section>
  );
}

export default SkillCard;