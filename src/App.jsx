import AboutMe from "./components/Aboutme";
import Education from "./components/Education";
import Services from "./components/Services";

export default function Portfolio() {
  return (
    <main className="bg-black min-h-screen text-gray-300 font-sans">
      <AboutMe />
      <Services />
      <Education />
      <section
        id="projects"
        className="py-16 px-6 md:px-16 bg-black max-w-7xl mx-auto"
      >
        <p className="text-sm text-red-600 uppercase tracking-wide mb-2">
          ▶ Mes Projets
        </p>
        <h2 className="text-4xl font-extrabold text-white mb-12">
          Ce que j'ai réalisé
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard
            title="💬 Link — Messagerie Web"
            description="Application de messagerie en temps réel pour étudiants ENSPD. Chat global, privé et par département avec avatars et statut en ligne."
            codeLink="https://github.com/gattdaniel/lynk-web"
            liveLink="https://link-enspd.netlify.app"
            tags={["React JS", "Firebase", "Tailwind"]}
          />
          <ProjectCard
            title="📱 Link — Version Mobile"
            description="Version mobile de Link développée avec React Native et Expo. Disponible sur Android via APK."
            codeLink="https://github.com/gattdaniel/Link-mobile"
            liveLink="https://expo.dev/accounts/gattdaniel/projects/Link/builds/673318f2-b325-4334-abe2-439321087b0a"
            tags={["React Native", "Expo", "Firebase"]}
          />
          <ProjectCard
            title="📦 SPN Facturation"
            description="Application web de gestion des bons de livraison pour la Société des Produits Nouveaux avec calcul automatique des totaux et impression."
            codeLink="https://github.com/gattdaniel/spn-facturation"
            liveLink="https://spn-facturation.netlify.app"
            tags={["JavaScript", "Firebase", "HTML/CSS"]}
          />
          <ProjectCard
            title="💊 SmartPharma237"
            description="Application de gestion pharmaceutique avec alertes de stock, enregistrement des ventes et export CSV."
            codeLink="https://github.com/gattdaniel/smartpharma237"
            liveLink="https://smartpharma237.netlify.app"
            tags={["React JS", "Firebase", "Tailwind"]}
          />
        </div>
      </section>

      {/* Section Contact / Call to Action */}
      <section
        id="contact"
        className="flex flex-col md:flex-row items-center justify-center gap-6 py-12 bg-red-700 text-white rounded-lg mx-6 md:mx-32 mt-16"
      >
        <h2 className="text-3xl font-bold max-w-lg text-center md:text-left">
          Un projet en tête ? Réalisons-le ensemble.
        </h2>
        <a
          href="mailto:tamdiengtchabdaguyalain@gmail.com"
          className="bg-black text-red-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
        >
          Contactez-moi
        </a>
      </section>
    </main>
  );
}

// Composant pour carte projet
function ProjectCard({ title, description, codeLink, liveLink, tags }) {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl shadow border border-zinc-800 hover:border-red-900 transition-all duration-300 flex flex-col justify-between group">
      <div>
        <h3 className="font-bold text-xl mb-3 text-white group-hover:text-red-500 transition-colors">
          {title}
        </h3>
        <p className="text-sm mb-4 text-gray-400 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-zinc-800 text-gray-300 px-3 py-1 rounded-full border border-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-4">
        <a
          href={codeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center border border-red-700 text-red-500 hover:bg-red-700 hover:text-white transition py-2 rounded-lg text-sm font-semibold"
        >
          GitHub
        </a>
        {liveLink && liveLink !== "#" && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-red-700 hover:bg-red-600 text-white transition py-2 rounded-lg text-sm font-semibold"
          >
            Voir live
          </a>
        )}
      </div>
    </div>
  );
}
