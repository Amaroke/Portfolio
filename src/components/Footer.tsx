import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation("global");

  return (
    <footer className="relative border-t border-white/10 py-8">
      <p className="max-w-6xl mx-auto px-6 text-center text-xs text-slate-400">
        {t("footer.copyright", { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
