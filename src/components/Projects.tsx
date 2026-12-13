import { useTranslation } from "react-i18next";
import GitHubIcon from "~icons/simple-icons/github";
import ExternalLinkIcon from "~icons/lucide/external-link";
import FileTextIcon from "~icons/lucide/file-text";

type LinkKind = "code" | "demo" | "slides";

interface ProjectLink {
  kind: LinkKind;
  href: string;
}

interface Project {
  key: string;
  name: string;
  stack: string[];
  links: ProjectLink[];
  image?: string;
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const featured: Project[] = [
  {
    key: "jellynas",
    name: "Jellynas",
    stack: ["Rust", "Docker", "TrueNAS", "GitHub Actions", "Claude Code"],
    links: [{ kind: "code", href: "https://github.com/Amaroke/Jellynas" }],
    image: asset("projects/jellynas.webp"),
  },
  {
    key: "amarokeInsights",
    name: "AmarokeInsights",
    stack: ["TypeScript", "React", "Vite", "Tailwind"],
    links: [
      { kind: "code", href: "https://github.com/Amaroke/AmarokeInsights" },
      { kind: "demo", href: "https://amaroke.github.io/AmarokeInsights/" },
    ],
    image: asset("projects/amaroke-insights.webp"),
  },
];

const others: Project[] = [
  {
    key: "esBdd",
    name: "ES-BDD",
    stack: ["Java", "Cucumber", "Slidev", "Claude Code"],
    links: [
      { kind: "slides", href: "https://github.com/Amaroke/ES-BDD" },
      { kind: "code", href: "https://github.com/Amaroke/ES-BDD-demo" },
    ],
  },
  {
    key: "charadle",
    name: "Charadle",
    stack: ["TypeScript", "Next.js", "React", "Tailwind"],
    links: [
      { kind: "code", href: "https://github.com/Amaroke/Charadle" },
      { kind: "demo", href: "https://charadle-v2.vercel.app/" },
    ],
  },
  {
    key: "glUpgradePlanner",
    name: "GL Upgrade Planner",
    stack: ["TypeScript", "React", "Vite", "Tailwind"],
    links: [
      { kind: "code", href: "https://github.com/Amaroke/GL-Upgrade-Planner" },
      { kind: "demo", href: "https://amaroke.github.io/GL-Upgrade-Planner/" },
    ],
  },
  {
    key: "milkLinks",
    name: "MilkLinks",
    stack: ["TypeScript", "React", "Vite", "Tailwind"],
    links: [
      { kind: "code", href: "https://github.com/Amaroke/MilkLinks" },
      { kind: "demo", href: "https://amaroke.github.io/MilkLinks/" },
    ],
  },
];

const publicationLinks = [
  {
    label: "PDF",
    href: asset("publications/case-based-cleaning-of-text-images.pdf"),
  },
  { label: "HAL", href: "https://hal.science/hal-04393829v1" },
  {
    label: "Springer",
    href: "https://doi.org/10.1007/978-3-031-40177-0_22",
  },
  { label: "Code", href: "https://github.com/Amaroke/Georges" },
];

const linkStyles: Record<LinkKind, string> = {
  code: "text-slate-300 hover:text-orange-400",
  demo: "text-orange-400 hover:text-orange-300",
  slides: "text-orange-400 hover:text-orange-300",
};

const linkIcons = {
  code: GitHubIcon,
  demo: ExternalLinkIcon,
  slides: ExternalLinkIcon,
};

function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation("global");

  return (
    <article className="flex flex-col rounded-xl border border-white/10 bg-space-card hover:border-orange-500/40 transition-colors duration-200 overflow-hidden">
      {project.image && (
        <img
          src={project.image}
          alt=""
          width={1200}
          height={600}
          loading="lazy"
          className="w-full aspect-2/1 object-cover border-b border-white/10"
        />
      )}

      <div className="flex flex-col gap-4 p-6 flex-1">
        <h3
          className={`font-bold font-display text-white ${
            project.image ? "text-2xl" : "text-xl"
          }`}
        >
          {project.name}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed flex-1">
          {t(`projects.items.${project.key}.description`)}
        </p>

        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-slate-400"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 pt-4 border-t border-white/5 text-sm">
          {project.links.map(({ kind, href }) => {
            const Icon = linkIcons[kind];
            return (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t(`projects.${kind}`)} ${project.name}`}
                className={`inline-flex items-center gap-2 transition-colors duration-200 ${linkStyles[kind]}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {t(`projects.${kind}`)}
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}

function Publication() {
  const { t } = useTranslation("global");

  return (
    <div className="mt-12 pt-8 border-t border-white/10 text-sm text-slate-400 leading-relaxed">
      <h3 className="flex items-center gap-2 font-display font-bold text-white text-base mb-3">
        <FileTextIcon className="w-4 h-4 text-orange-400" aria-hidden="true" />
        {t("projects.publication.title")}
      </h3>
      <p className="text-slate-300">
        <cite lang="en">Case-Based Cleaning of Text Images</cite>, ICCBR 2023,
        Aberdeen
      </p>
      <p className="max-w-3xl">{t("projects.publication.description")}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3">
        {publicationLinks.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-orange-400 hover:text-orange-300 transition-colors duration-200"
          >
            {label}
          </a>
        ))}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-slate-400 hover:text-orange-400 transition-colors duration-200"
        >
          {t("projects.publication.license")}
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useTranslation("global");

  return (
    <section
      id="projects"
      className="section-animate py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-3">
          {t("projects.title")}
        </h2>
        <p className="text-slate-400 mb-12">{t("projects.description")}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...featured, ...others].map((project) => (
            <ProjectCard key={project.key} project={project} />
          ))}
        </div>

        <Publication />
      </div>
    </section>
  );
}
