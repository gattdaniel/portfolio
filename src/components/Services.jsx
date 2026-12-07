import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiAngular,
  SiTailwindcss,
  SiFirebase,
  SiPostgresql,
  SiPrisma,
  SiExpo,
  SiGit,
  SiGithub,
  SiNetlify,
  SiCloudinary,
  SiJira,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Développement Front-End",
    description:
      "Création d'interfaces web modernes, responsives et interactives.",
    skills: [
      { name: "React.js", icon: SiReact, color: "text-cyan-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
      { name: "Angular", icon: SiAngular, color: "text-red-400" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
    ],
  },
  {
    title: "Back-End & Données",
    description:
      "Développement de fonctionnalités serveur et gestion des données.",
    skills: [
      { name: "Prisma ORM", icon: SiPrisma, color: "text-slate-200" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-sky-400" },
      { name: "Firebase", icon: SiFirebase, color: "text-yellow-400" },
    ],
  },
  {
    title: "Développement Mobile",
    description: "Conception d'applications mobiles multiplateformes.",
    skills: [
      { name: "React Native", icon: SiReact, color: "text-cyan-400" },
      { name: "Expo", icon: SiExpo, color: "text-white" },
    ],
  },
  {
    title: "Outils & Déploiement",
    description: "Gestion du code source, collaboration et mise en production.",
    skills: [
      { name: "Git", icon: SiGit, color: "text-orange-400" },
      { name: "GitHub", icon: SiGithub, color: "text-white" },
      { name: "Netlify", icon: SiNetlify, color: "text-teal-400" },
      { name: "Cloudinary", icon: SiCloudinary, color: "text-blue-400" },
      { name: "Jira", icon: SiJira, color: "text-blue-400" },
    ],
  },
];

function SkillCard({ skill }) {
  const Icon = skill.icon;

  return (
    <div className="flex items-center gap-3 bg-[#0B1945] border border-blue-900/50 hover:border-blue-500/60 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1">
      <div className={`text-2xl ${skill.color}`}>
        <Icon />
      </div>

      <span className="text-sm md:text-base font-medium text-slate-200">
        {skill.name}
      </span>
    </div>
  );
}

export default function Services() {
  return (
    <section id="skills" className="bg-[#071638] px-6 md:px-16 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400 mb-3">
            Compétences techniques
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Les technologies que j'utilise
          </h2>

          <p className="text-slate-400 leading-relaxed">
            Mon environnement technique couvre le développement web et mobile,
            la gestion des données ainsi que les outils nécessaires à la
            collaboration et au déploiement des applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="bg-[#101F50] border border-blue-900/60 rounded-2xl p-6 md:p-8 hover:border-blue-500/50 transition-colors"
            >
              <div className="mb-7">
                <h3 className="text-xl font-bold text-white mb-2">
                  {group.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {group.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {group.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 bg-blue-500/5 border border-blue-400/20 rounded-2xl p-6">
          <p className="text-sm text-blue-200 leading-relaxed">
            <span className="font-bold text-white">
              Ma méthode de travail :{" "}
            </span>
            comprendre le besoin, concevoir une solution, développer, tester et
            améliorer progressivement le produit.
          </p>
        </div>
      </div>
    </section>
  );
}
