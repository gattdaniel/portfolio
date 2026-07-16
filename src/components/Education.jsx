export default function Education() {
  const formation = [
    {
      titre: "Master 1 en Génie Logiciel",
      ecole: "École Nationale Supérieure Polytechnique de Douala (ENSPD)",
      annee: "2025 - Présent",
      desc: "Formation avancée en ingénierie logicielle, conception de systèmes, développement d’applications et approfondissement des compétences techniques.",
    },
    {
      titre: "Licence en Génie Logiciel",
      ecole: "Institut Universitaire de Technologie de Douala (IUT)",
      annee: "2022 - 2025",
      desc: "Acquisition des bases solides en développement logiciel, algorithmique, bases de données, programmation et méthodologie de projet.",
    },
    {
      titre: "Certification en React Native",
      ecole: "Formation en ligne",
      annee: "2025",
      desc: "Certification axée sur le développement d’applications mobiles cross-platform avec React Native et Expo.",
      link: "https://believemy.com/fr/certifications/117688814637877",
    },
  ];

  return (
    <section id="education" className="w-full bg-black py-20 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-12 text-white text-center md:text-left">
          Cursus Académique
        </h2>

        <div className="relative border-l-2 border-red-700 ml-3 md:ml-0">
          {formation.map((item, index) => (
            <div key={index} className="mb-10 ml-6 relative">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-red-700 rounded-full -left-3 ring-8 ring-black">
                <svg
                  className="w-3 h-3 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 20a10 10 0 100-20 10 10 0 000 20zm-1-7h2v2H9v-2zm0-8h2v6H9V5z" />
                </svg>
              </span>

              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-red-900 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl font-bold text-white">{item.titre}</h3>
                  <span className="text-sm text-red-500 font-mono font-semibold bg-red-900/20 px-3 py-1 rounded-full w-fit">
                    {item.annee}
                  </span>
                </div>

                <p className="text-gray-400 font-medium mb-3 italic">
                  {item.ecole}
                </p>

                <p className="text-gray-300 leading-relaxed">{item.desc}</p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    Voir la certification
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h6m0 0v6m0-6L10 16m-4 4h8a2 2 0 002-2v-8"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
