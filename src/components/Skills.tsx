import { useTranslation } from "react-i18next";
import HeartIcon from "~icons/lucide/heart";
import JavaIcon from "~icons/devicon/java?raw";
import SpringIcon from "~icons/devicon/spring?raw";
import MavenIcon from "~icons/devicon/maven?raw";
import OracleIcon from "~icons/devicon/oracle?raw";
import GitIcon from "~icons/devicon/git?raw";
import GitLabIcon from "~icons/devicon/gitlab?raw";
import IntelliJIcon from "~icons/devicon/intellij?raw";
import JiraIcon from "~icons/devicon/jira?raw";
import ConfluenceIcon from "~icons/devicon/confluence?raw";
import JavaScriptIcon from "~icons/devicon/javascript?raw";
import TypeScriptIcon from "~icons/devicon/typescript?raw";
import ReactIcon from "~icons/devicon/react?raw";
import TailwindIcon from "~icons/devicon/tailwindcss?raw";
import HtmlIcon from "~icons/devicon/html5?raw";
import ViteIcon from "~icons/devicon/vitejs?raw";
import NodeIcon from "~icons/devicon/nodejs?raw";
import VSCodeIcon from "~icons/devicon/vscode?raw";
import PostmanIcon from "~icons/devicon/postman?raw";
import DockerIcon from "~icons/devicon/docker?raw";
import CucumberIcon from "~icons/simple-icons/cucumber?raw";
import OpenShiftIcon from "~icons/simple-icons/redhatopenshift?raw";
import BrunoIcon from "~icons/simple-icons/bruno?raw";
import GitHubIcon from "~icons/simple-icons/github?raw";
import ClaudeIcon from "~icons/simple-icons/claude?raw";

type Skill = {
  name: string;
  icon: string;
  favorite?: boolean;
};

const svg = (raw: string, color = "currentColor") =>
  `data:image/svg+xml,${encodeURIComponent(
    raw
      .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
      .replace(/currentColor/g, color),
  )}`;
const pub = (file: string) => `${import.meta.env.BASE_URL}icons/${file}`;

const workSkills: Skill[] = [
  { name: "Java", icon: svg(JavaIcon), favorite: true },
  { name: "Spring Boot", icon: svg(SpringIcon), favorite: true },
  { name: "Maven", icon: svg(MavenIcon) },
  { name: "Oracle", icon: svg(OracleIcon) },
  { name: "OpenShift", icon: svg(OpenShiftIcon, "#EE0000") },
  { name: "GitLab", icon: svg(GitLabIcon) },
  { name: "XLDeploy", icon: pub("xldeploy.png") },
  { name: "XLRelease", icon: pub("xlrelease.png") },
  { name: "Git", icon: svg(GitIcon) },
  { name: "IntelliJ", icon: svg(IntelliJIcon), favorite: true },
  { name: "DBeaver", icon: pub("dbeaver.svg") },
  { name: "Bruno", icon: svg(BrunoIcon, "#F4AA41") },
  { name: "Jira", icon: svg(JiraIcon) },
  { name: "Confluence", icon: svg(ConfluenceIcon) },
];

const personalSkills: Skill[] = [
  { name: "TypeScript", icon: svg(TypeScriptIcon), favorite: true },
  { name: "React", icon: svg(ReactIcon), favorite: true },
  { name: "Tailwind", icon: svg(TailwindIcon), favorite: true },
  { name: "Claude Code", icon: svg(ClaudeIcon, "#D97757"), favorite: true },
  { name: "Docker", icon: svg(DockerIcon) },
  { name: "Vite", icon: svg(ViteIcon), favorite: true },
  { name: "Node.js", icon: svg(NodeIcon) },
  { name: "JavaScript", icon: svg(JavaScriptIcon) },
  { name: "HTML / CSS", icon: svg(HtmlIcon) },
  { name: "Cucumber", icon: svg(CucumberIcon, "#23D96C") },
  { name: "Postman", icon: svg(PostmanIcon) },
  { name: "GitHub", icon: svg(GitHubIcon, "#FFFFFF") },
  { name: "VS Code", icon: svg(VSCodeIcon), favorite: true },
];

function SkillGroup({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-space-card p-6">
      <h3 className="text-white text-lg font-bold font-display mb-5">
        {title}
      </h3>
      <ul className="flex flex-wrap gap-2.5">
        {skills.map(({ name, icon, favorite }) => (
          <li
            key={name}
            className="inline-flex items-center gap-2.5 px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-slate-300"
          >
            <img src={icon} alt="" className="w-5 h-5 object-contain" />
            {name}
            {favorite && (
              <HeartIcon
                className="w-3 h-3 text-orange-400"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const { t } = useTranslation("global");

  return (
    <section id="skills" className="section-animate py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-3">
          {t("skills.title")}
        </h2>
        <p className="flex items-center gap-2 text-slate-400 text-sm mb-12">
          <HeartIcon
            className="w-3.5 h-3.5 text-orange-400"
            aria-hidden="true"
          />
          {t("skills.favorites")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkillGroup title={t("skills.work")} skills={workSkills} />
          <SkillGroup title={t("skills.personal")} skills={personalSkills} />
        </div>
      </div>
    </section>
  );
}
