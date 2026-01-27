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
      <nav className="w-full bg-slate-800 sm:px-9 sticky top-4 z-50 rounded-full">
        <ul className="flex flex-row text-nowrap text-white justify-center content-around object-contain p-4 ">
          {tabs}
        </ul>
      </nav>
    </>
  );
}

export default Nav