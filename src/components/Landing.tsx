import { useTranslation } from "react-i18next";
import ArrowDownIcon from "~icons/lucide/arrow-down";

const paragraphs = ["job", "finance", "agentic"];

export default function Hero() {
  const { t } = useTranslation("global");

  return (
    <section
      id="home"
      className="min-h-[92vh] flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center pt-28 pb-16 md:py-16 w-full">
        <div className="max-w-3xl">
          <h1
            className="animate-fade-up text-3xl min-[360px]:text-4xl sm:text-5xl md:text-6xl font-bold font-display text-white leading-tight mb-4"
            style={{ animationDelay: "0.05s" }}
          >
            Hugo Mathieu&nbsp;Steinbach
          </h1>

          <p
            className="animate-fade-up text-xl md:text-2xl text-orange-400 font-display font-medium mb-6"
            style={{ animationDelay: "0.15s" }}
          >
            {t("hero.tagline")}
          </p>

          <div
            className="animate-fade-up text-slate-300 text-base md:text-lg leading-relaxed mb-10 max-w-xl flex flex-col gap-4"
            style={{ animationDelay: "0.25s" }}
          >
            {paragraphs.map((key) => (
              <p key={key}>{t(`hero.${key}`)}</p>
            ))}
          </div>

          <a
            href="#projects"
            className="group animate-fade-up inline-flex items-center gap-3 px-6 py-3 rounded-full border border-orange-400/60 bg-space text-white font-medium font-display hover:border-orange-400 hover:bg-orange-400 hover:text-space transition-colors duration-200"
            style={{ animationDelay: "0.35s" }}
          >
            {t("hero.cta")}
            <ArrowDownIcon
              className="w-4 h-4 text-orange-400 group-hover:text-space motion-safe:group-hover:translate-y-0.5 transition duration-200"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="hidden md:block">
          <img
            src={`${import.meta.env.BASE_URL}profile.webp`}
            alt=""
            width={576}
            height={576}
            fetchPriority="high"
            className="w-72 h-72 rounded-full object-cover border border-white/10"
          />
        </div>
      </div>
    </section>
  );
}
