import {
  SiReact,
  SiFirebase,
  SiCloudinary,
  SiNetlify,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";

export default function Services() {
  const services = [
    {
      icon: <SiReact className="text-cyan-400" />,
      title: "React JS",
      description:
        "Développement d'applications web modernes, rapides et interactives avec React JS, hooks, context API et routing.",
    },
    {
      icon: <SiReact className="text-sky-500" />,
      title: "React Native",
      description:
        "Création d'applications mobiles cross-platform pour Android et iOS avec React Native et Expo.",
    },
    {
      icon: <SiFirebase className="text-yellow-500" />,
      title: "Firebase",
      description:
        "Intégration de bases de données en temps réel, authentification et stockage cloud avec Firebase.",
    },
    {
      icon: <SiReact className="text-cyan-400" />,
      title: "Front-End Development",
      description:
        "Création d'interfaces modernes, responsives et performantes avec React JS, Tailwind CSS et JavaScript moderne.",
    },
    {
      icon: <SiJavascript className="text-yellow-400" />,
      title: "JavaScript ES6+",
      description:
        "Développement d'applications dynamiques avec JavaScript moderne (ES6+), manipulation du DOM, consommation d'API REST et logique métier.",
    },
    {
      icon: <SiFirebase className="text-yellow-500" />,
      title: "Backend Firebase",
      description:
        "Développement de backends serverless avec Firebase Authentication, Firestore, Storage et gestion des rôles utilisateurs.",
    },
    {
      icon: <SiNetlify className="text-teal-500" />,
      title: "Déploiement",
      description:
        "Mise en production d'applications web sur Netlify et d'applications mobiles avec Expo EAS Build.",
    },
    {
      icon: <SiCloudinary className="text-blue-500" />,
      title: "Intégration API",
      description:
        "Connexion d'applications à des services tiers comme Cloudinary pour la gestion des médias.",
    },
  ];

  return (
    <section className="w-full bg-black py-16 px-6 md:px-16">
      <p className="text-sm text-red-700 uppercase tracking-wide mb-2">
         Mes Services
      </p>

      <h2 className="text-4xl font-extrabold text-white mb-12">
        Ce que je fais
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon, title, description }) => (
          <div
            key={title}
            className="bg-zinc-900 p-8 rounded-xl shadow hover:shadow-red-900/20 hover:shadow-lg transition-all duration-300 group border border-zinc-800 hover:border-red-900"
          >
            <div className="text-4xl mb-4">{icon}</div>

            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
              {title}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
