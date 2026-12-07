export default function AboutMe() {
  return (
    <>
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#071638]/95 backdrop-blur-xl border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-4 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="text-xl font-extrabold tracking-tight text-white"
          >
            Guy Alain<span className="text-blue-400">.</span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-blue-400 transition-colors">
              Accueil
            </a>
            <a href="#about" className="hover:text-blue-400 transition-colors">
              À propos
            </a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">
              Compétences
            </a>
            <a
              href="#experience"
              className="hover:text-blue-400 transition-colors"
            >
              Expérience
            </a>
            <a
              href="#projects"
              className="hover:text-blue-400 transition-colors"
            >
              Projets
            </a>
          </nav>

          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all"
          >
            Me contacter
          </a>
        </div>

        <div className="lg:hidden flex justify-center gap-5 px-4 pb-3 text-xs font-medium text-slate-400">
          <a href="#about" className="hover:text-blue-400">
            À propos
          </a>
          <a href="#skills" className="hover:text-blue-400">
            Compétences
          </a>
          <a href="#experience" className="hover:text-blue-400">
            Expérience
          </a>
          <a href="#projects" className="hover:text-blue-400">
            Projets
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#071638] px-6 md:px-16 py-20 md:py-2"
      >
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 w-[550px] h-[550px] rounded-full bg-blue-600/10 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center gap-2 border border-blue-400/30 bg-blue-500/10 rounded-full px-4 py-2 mb-7">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-xs md:text-sm font-medium text-blue-200">
                Développement logiciel · Web & Mobile
              </span>
            </div>

            <p className="text-blue-400 font-semibold tracking-wide mb-4">
              Bonjour, je suis
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Tamdieng Tchabda
              <span className="block text-blue-400">Guy Alain</span>
            </h1>

            <h2 className="text-xl md:text-2xl text-slate-300 font-semibold mt-6">
              Développeur logiciel
            </h2>

            <p className="text-slate-400 text-base md:text-lg leading-relaxed mt-5 max-w-xl">
              Je conçois et développe des applications web et mobiles en
              transformant des besoins concrets en solutions numériques
              fonctionnelles, intuitives et évolutives.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-950/40"
              >
                Découvrir mes projets
              </a>

              <a
                href="/cv_tamdieng_guy_alain (2).pdf"
                download="CV_Tamdieng_Guy_Alain.pdf"
                className="border border-blue-400/40 hover:border-blue-400 text-blue-100 hover:bg-blue-500/10 px-6 py-3.5 rounded-xl font-semibold transition-all"
              >
                Télécharger mon CV ↓
              </a>
            </div>

            <div className="flex items-center gap-6 mt-10">
              <a
                href="https://github.com/gattdaniel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
              >
                GitHub ↗
              </a>

              <a
                href="mailto:tamdiengtchabdaguyalain@gmail.com"
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
              >
                Email ↗
              </a>
            </div>
          </div>

          {/* PHOTO */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/10 blur-2xl" />

              <div className="relative w-64 h-72 sm:w-80 sm:h-96 md:w-80 md:h-[420px] rounded-[2rem] overflow-hidden border border-blue-400/30 shadow-2xl shadow-blue-950/50">
                <img
                  src="/photo-profil.png"
                  alt="Portrait de Guy Alain Tamdieng Tchabda"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 bg-[#10275F] border border-blue-400/30 rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-2xl font-bold text-white">M2</p>
                <p className="text-xs text-blue-200 mt-1">Génie Logiciel</p>
              </div>

              <div className="absolute -top-5 -right-5 w-16 h-16 rounded-2xl border border-blue-400/30 bg-[#10275F] flex items-center justify-center">
                <span className="text-3xl text-blue-400 font-bold">
                  {"</>"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#0B1945] px-6 md:px-16 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400 mb-4">
              À propos de moi
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-7">
              La technologie au service des besoins réels.
            </h2>

            <div className="space-y-5 text-slate-300 leading-relaxed">
              <p>
                Je suis développeur logiciel, titulaire d'une Licence en Génie
                Logiciel et actuellement en Master 2 à l'École Nationale
                Supérieure Polytechnique de Douala (ENSPD).
              </p>

              <p>
                Mon parcours m'a permis de travailler sur des applications web
                et mobiles, aussi bien dans le cadre de projets académiques que
                de réalisations personnelles. J'ai également effectué un stage
                en développement Front-End chez Formuloo, une entreprise
                canadienne, en travaillant avec Angular et TypeScript.
              </p>

              <p>
                J'accorde une importance particulière à la compréhension des
                besoins, à la qualité du code, à la conception des solutions et
                à l'apprentissage continu. Mon objectif est de construire des
                applications utiles, maintenables et adaptées à leurs
                utilisateurs.
              </p>
            </div>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 mt-8 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Découvrir mon parcours
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#10275F] border border-blue-900/60 rounded-2xl p-6">
              <p className="text-3xl font-bold text-blue-400">Web</p>
              <p className="text-sm text-slate-300 mt-2">
                Applications modernes et responsives
              </p>
            </div>

            <div className="bg-[#10275F] border border-blue-900/60 rounded-2xl p-6">
              <p className="text-3xl font-bold text-blue-400">Mobile</p>
              <p className="text-sm text-slate-300 mt-2">
                Applications multiplateformes
              </p>
            </div>

            <div className="bg-[#10275F] border border-blue-900/60 rounded-2xl p-6">
              <p className="text-3xl font-bold text-blue-400">Data</p>
              <p className="text-sm text-slate-300 mt-2">
                Modélisation et gestion des données
              </p>
            </div>

            <div className="bg-[#10275F] border border-blue-900/60 rounded-2xl p-6">
              <p className="text-3xl font-bold text-blue-400">Team</p>
              <p className="text-sm text-slate-300 mt-2">
                Collaboration et travail en équipe
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
