import AboutMe from "./components/Aboutme";
import Education from "./components/Education";
import Services from "./components/Services";

const projects = [
  {
    number: "01",
    title: "Scolia",
    category: "Plateforme web · Full-Stack",
    description:
      "Conception et développement d'une plateforme de gestion des établissements scolaires, de publication des listes de fournitures et de réservation de cahiers.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
    ],
    codeLink: "https://github.com/gattdaniel/scolia",
    liveLink: "https://scolia-fourniture.netlify.app",
    featured: true,
  },
  {
    number: "02",
    title: "Link — Messagerie Web",
    category: "Application web",
    description:
      "Application de messagerie en temps réel destinée aux étudiants de l'ENSPD. Elle propose des discussions globales, privées et par département, avec avatars et statut de présence.",
    tags: ["React.js", "Firebase", "Tailwind CSS"],
    codeLink: "https://github.com/gattdaniel/lynk-web",
    liveLink: "https://link-enspd.netlify.app",
  },
  {
    number: "03",
    title: "Link — Application Mobile",
    category: "Application mobile",
    description:
      "Version mobile de Link développée pour Android avec React Native et Expo, en réutilisant les fonctionnalités de messagerie de la plateforme.",
    tags: ["React Native", "Expo", "Firebase"],
    codeLink: "https://github.com/gattdaniel/Link-mobile",
    liveLink:
      "https://expo.dev/accounts/gattdaniel/projects/Link/builds/673318f2-b325-4334-abe2-439321087b0a",
  },
  {
    number: "04",
    title: "SPN Facturation",
    category: "Application de gestion",
    description:
      "Application web de gestion des bons de livraison pour la Société des Produits Nouveaux, avec calcul automatique des totaux et génération de documents imprimables.",
    tags: ["JavaScript", "Firebase", "HTML", "CSS"],
    codeLink: "https://github.com/gattdaniel/spn-facturation",
    liveLink: "https://spn-facturation.netlify.app",
  },
  {
    number: "05",
    title: "SmartPharma237",
    category: "Application de gestion",
    description:
      "Application de gestion pharmaceutique permettant le suivi des stocks, les alertes de disponibilité, l'enregistrement des ventes et l'export des données au format CSV.",
    tags: ["React.js", "Firebase", "Tailwind CSS"],
    codeLink: "https://github.com/gattdaniel/smartpharma237",
    liveLink: "https://smartpharma237.netlify.app",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl mb-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400 mb-3">
        {eyebrow}
      </p>

      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
        {title}
      </h2>

      {description && (
        <p className="text-slate-400 leading-relaxed">{description}</p>
      )}
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-[#0B1945] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Expérience"
          title="Mon expérience professionnelle"
          description="Une première expérience en environnement professionnel, complétée par la réalisation de projets personnels."
        />

        <div className="bg-[#101F50] border border-blue-900/60 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <p className="text-blue-400 text-sm font-semibold mb-2">
                Stage académique · À distance
              </p>

              <h3 className="text-2xl font-bold text-white">
                Développeur Front-End
              </h3>

              <p className="text-slate-300 mt-1">Formuloo</p>
            </div>

            <span className="text-sm text-blue-200 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-2 w-fit">
              Août – Octobre 2026
            </span>
          </div>

          <p className="text-slate-300 leading-relaxed max-w-4xl">
            Participation au développement Front-End d'applications avec Angular
            et TypeScript. Collaboration à distance, suivi des tâches et
            coordination du travail au sein de l'équipe à l'aide d'outils comme
            Jira, Slack, Microsoft Teams et Miro.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {["Angular", "TypeScript", "Jira", "Slack", "Teams", "Miro"].map(
              (technology) => (
                <span
                  key={technology}
                  className="text-xs font-medium text-blue-200 bg-blue-500/10 border border-blue-400/20 px-3 py-2 rounded-lg"
                >
                  {technology}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 ${
        project.featured
          ? "bg-gradient-to-br from-[#10275F] to-[#0B1945] border-blue-500/50 md:col-span-2"
          : "bg-[#101F50] border-blue-900/60 hover:border-blue-500/60"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-sm font-mono text-blue-400">
            / {project.number}
          </span>

          {project.featured && (
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-200 bg-blue-500/15 border border-blue-400/30 rounded-full px-3 py-2">
              Projet principal
            </span>
          )}
        </div>

        <p className="text-sm text-blue-300 mb-2">{project.category}</p>

        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-slate-300 bg-[#071638] border border-blue-900/70 rounded-lg px-3 py-2"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-auto">
        <a
          href={project.codeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-blue-400/50 text-blue-200 hover:bg-blue-500/15 px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
        >
          Code source
          <span aria-hidden="true">↗</span>
        </a>

        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
          >
            Voir le projet
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-[#071638] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Portfolio"
          title="Des projets concrets, des solutions utiles"
          description="Quelques applications web et mobiles que j'ai conçues et développées dans le cadre de mes projets personnels et académiques."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 md:px-16 py-24 bg-[#0B1945]">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400 mb-3">
          Contact
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Construisons quelque chose ensemble.
        </h2>

        <p className="max-w-2xl mx-auto text-slate-400 leading-relaxed mb-10">
          Je suis ouvert aux opportunités professionnelles, aux collaborations
          et aux projets de développement logiciel. N'hésitez pas à me
          contacter.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:tamdiengtchabdaguyalain@gmail.com"
            className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
          >
            M'envoyer un e-mail
          </a>

          <a
            href="https://www.linkedin.com/in/guy-alain-tamdieng-tchabda-developpeur/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-xl border border-blue-400/40 hover:bg-blue-500/10 text-blue-300 font-semibold transition-colors"
          >
            Mon profil LinkedIn ↗
          </a>

          <a
            href="https://github.com/gattdaniel"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-xl border border-slate-600 hover:border-blue-400 text-slate-200 font-semibold transition-colors"
          >
            Mon GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#071638] border-t border-blue-900/50 px-6 md:px-16 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <p className="text-sm text-slate-500 text-center">
          © {new Date().getFullYear()} Guy Alain Tamdieng Tchabda. Tous droits
          réservés.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="https://github.com/gattdaniel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/guy-alain-tamdieng-tchabda-developpeur/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="mailto:tamdiengtchabdaguyalain@gmail.com"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            E-mail
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-[#071638] text-slate-200 font-sans">
      <AboutMe />
      <Services />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
