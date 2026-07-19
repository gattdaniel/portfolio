import {
  SiReact,
  SiFirebase,
  SiGithub,
  SiTailwindcss,
  SiJavascript,
  SiExpo,
  SiCloudinary,
  SiNetlify,
} from "react-icons/si";

export default function AboutMe() {
  const skills = [
    { icon: <SiReact className="text-cyan-400" />, label: "React.js" },
    { icon: <SiExpo className="text-white" />, label: "React Native / Expo" },
    { icon: <SiFirebase className="text-yellow-500" />, label: "Firebase" },
    { icon: <SiTailwindcss className="text-sky-400" />, label: "Tailwind CSS" },
    { icon: <SiJavascript className="text-yellow-400" />, label: "JavaScript" },
    { icon: <SiGithub className="text-white" />, label: "GitHub" },
    { icon: <SiNetlify className="text-teal-400" />, label: "Netlify" },
    { icon: <SiCloudinary className="text-blue-400" />, label: "Cloudinary" },
  ];

  return (
    <>
      {/* HEADER */}
      <header className="w-full bg-black/90 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-4 flex items-center justify-between">
          <nav className="hidden md:flex items-center gap-8 text-gray-300">
            <a href="#home" className="hover:text-red-600 transition-colors">
              Accueil
            </a>
            <a href="#about" className="hover:text-red-600 transition-colors">
              À propos
            </a>
            <a href="#skills" className="hover:text-red-600 transition-colors">
              Compétences
            </a>
            <a href="#contact" className="hover:text-red-600 transition-colors">
              Contact
            </a>
          </nav>

          <a
            href="/cv_tamdieng_guy_alain (2).pdf"
            download="CV_Tamdieng_Guy_Alain.pdf"
            className="bg-red-700 hover:bg-red-600 transition-all duration-300 text-white rounded-xl py-2 px-5 font-semibold shadow-lg"
          >
            Télécharger CV
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="flex flex-col md:flex-row w-full min-h-[80vh] bg-black px-6 md:px-16 py-12 items-center"
      >
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left">
          <p className="text-sm text-red-700 mb-2 uppercase tracking-wide font-semibold">
            Hello, my name is
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-white leading-tight">
            Tamdieng Tchabda Guy Alain
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-gray-400 max-w-xl">
            Je développe des interfaces web modernes et réactives avec React et
            Firebase. Sérieux, autonome et motivé, je suis prêt à rejoindre des
            projets concrets.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0">
          <img
            src="/photo-profil.png"
            alt="Photo de profil"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl shadow-2xl border border-zinc-800"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="w-full bg-zinc-900 py-20 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-6 text-white text-center md:text-left">
            Qui suis-je ?
          </h2>

          <p className="text-lg leading-relaxed mb-12 text-gray-300 max-w-3xl text-center md:text-left">
            Je suis un développeur frontend passionné par la création
            d’interfaces web fluides, esthétiques et centrées sur l’utilisateur.
            Avec une licence en Génie Logiciel et plusieurs mois
            d’expérimentation sur React js, react native, Firebase et Tailwind,
            j’ai appris à transformer des idées en produits fonctionnels. J’aime
            apprendre, collaborer et résoudre des problèmes concrets.
          </p>

          <div
            id="skills"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {skills.map(({ icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-zinc-800 hover:bg-zinc-700 p-4 rounded-xl border border-zinc-700 hover:border-red-900 transition-all duration-300"
              >
                <div className="text-2xl">{icon}</div>
                <span className="text-sm md:text-base font-medium text-gray-200">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center md:text-left">
            <a
              href="/TonCV.pdf"
              download
              className="inline-block bg-red-700 hover:bg-red-600 transition-all duration-300 text-white rounded-xl py-3 px-8 font-bold shadow-lg"
            >
              Télécharger mon CV
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
