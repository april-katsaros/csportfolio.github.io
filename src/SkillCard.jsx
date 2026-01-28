function SkillCard({title, iconList}) {
  const icons = iconList.map(icon => {
    return (
      <img src={icon.img} alt={icon.name} />
    )
  });
  return (
    <section className="bg-slate-800 w-full rounded-2xl flex h-64 drop-shadow-xl/50">
      <h4 className="text-xl">{title}</h4>

    </section>
  );
}