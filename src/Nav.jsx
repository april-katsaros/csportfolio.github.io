function Nav({tabsList}) {
  const tabs = tabsList.map(tab => {
    return (
      <li key={tab} className="px-12 text-center">
        <a href="">{tab}</a>
      </li>
    );
  });
  return (
    <>
      <nav className="rounded-4xl bg-slate-800 opacity-90 m-2 w-4/5 sticky top-2">
        <ul className="flex flex-row text-white justify-center content-around object-contain p-4 ">
          {tabs}
        </ul>
      </nav>
    </>
  );
}

export default Nav