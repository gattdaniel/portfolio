const education = [
  {
    period: "2025 – 2027",
    status: "En cours",
    title: "Master 2 en Génie Logiciel",
    school: "École Nationale Supérieure Polytechnique de Douala (ENSPD)",
    description:
      "Approfondissement des compétences en ingénierie logicielle, conception et développement de systèmes informatiques, architecture logicielle et gestion de projets.",
    current: true,
  },
  {
    period: "2022 – 2025",
    status: "Diplôme obtenu",
    title: "Licence en Génie Logiciel",
    school: "Institut Universitaire de Technologie de Douala (IUT)",
    description:
      "Formation en algorithmique, programmation, bases de données, développement logiciel et méthodologies de conception d'applications.",
    current: false,
  },
  {
    period: "2025",
    status: "Certification",
    title: "Certification en React Native",
    school: "BelieveMy",
    description:
      "Formation en développement d'applications mobiles multiplateformes avec React Native et Expo.",
    link: "https://believemy.com/fr/certifications/117688814637877",
    current: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-[#071638] px-6 md:px-16 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400 mb-3">
            Formation
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Mon parcours académique
          </h2>

          <p className="text-slate-400 leading-relaxed">
            Une formation en Génie Logiciel qui me permet de développer des
            compétences solides en conception, programmation et réalisation de
            solutions informatiques.
          </p>
        </div>

        <div className="relative max-w-4xl">
          <div className="absolute left-[11px] top-3 bottom-3 w-px bg-blue-500/30" />

          <div className="space-y-8">
            {education.map((item) => (
              <article key={item.title} className="relative pl-10">
                <span
                  className={`absolute left-0 top-7 w-6 h-6 rounded-full border-4 border-[#071638] ${
                    item.current
                      ? "bg-blue-400 shadow-lg shadow-blue-500/40"
                      : "bg-blue-700"
                  }`}
                />

                <div
                  className={`bg-[#101F50] border rounded-2xl p-6 md:p-8 transition-colors ${
                    item.current
                      ? "border-blue-500/50"
                      : "border-blue-900/60 hover:border-blue-500/40"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="text-sm font-semibold text-blue-300 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-2">
                      {item.period}
                    </span>

                    <span
                      className={`text-xs font-semibold rounded-full px-3 py-2 ${
                        item.current
                          ? "text-green-300 bg-green-500/10 border border-green-400/20"
                          : "text-slate-300 bg-slate-500/10 border border-slate-400/20"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                    {item.title}
                  </h3>

                  <p className="text-blue-300 font-medium mb-4">
                    {item.school}
                  </p>

                  <p className="text-slate-400 leading-relaxed">
                    {item.description}
                  </p>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors"
                    >
                      Consulter la certification
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
