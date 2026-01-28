function Skills() {
    return (
      <div id="skills" className="w-7/10 scroll-mt-48 md:scroll-mt-32">
        <h3 className="text-2xl">Skills</h3>
        <section className="bg-slate-800 w-full rounded-2xl flex h-64 drop-shadow-xl/50">
          <ul className="m-8">
            <h2 className="text-xl">Front-end</h2>
            <li>
              HTML
            </li>
            <li>
              CSS
            </li>
            <li>
              JavaScript
            </li>
            <li>
              React
            </li>
            <li>
              Avalonia
            </li>
          </ul>
          <ul className="m-8">
          <h2 className="text-xl">Back-end</h2>
            <li>
              Express
            </li>
            <li>
              Flask
            </li>
            <li>
              Node.js
            </li>
            <li>
              MongoDB
            </li>
            <li>
              PostgreSQL
            </li>
            <li>
              REST APIs
            </li>
          </ul>
          <ul className="m-8">
          <h2 className="text-xl">Languages</h2>
            <li>
              C#
            </li>
            <li>
              Java
            </li>
            <li>
              Python
            </li>
            <li>
              JavaScript
            </li>
            <li>
              Kotlin
            </li>
            <li>
              Bash
            </li>
          </ul>
        </section>
      </div>
    );
}

export default Skills;