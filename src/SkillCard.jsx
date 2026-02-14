function SkillCard({title, iconList}) {
  const icons = iconList.map(icon => {
    return (
      <img src={icon.img} alt={icon.name} />
    )
  });
  return (
    <section className="bg-slate-800 rounded-2xl flex max-w-64 h-128 drop-shadow-xl/50">
      <h4 className="text-xl">{title}</h4>
      {icons}
    </section>
  );
}

export default SkillCard;