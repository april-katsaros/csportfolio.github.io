function Nav({tabsList}) {
  const tabs = tabsList.map(tab => {
    return (
      <li key={tab} className="px-8 text-center">
        <a href="">{tab}</a>
      </li>
    );
  });
  return (
    <>
      <nav className="w-9/10 bg-slate-800 sticky top-4 z-50 rounded-2xl drop-shadow-xl/50">
        <div className="w-full">
					<ul className="flex flex-col md:flex-row  text-nowrap text-white justify-center content-around object-contain p-4 ">
						{tabs}
					</ul>
				</div>
      </nav>
    </>
  );
}

export default Nav