import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="mx-auto max-w-container px-6 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black text-ink sm:text-4xl">{t("aboutTitle")}</h2>
<p className="mt-5 text-ink/80">{t("aboutIntro")}</p>
<p className="mt-4 text-sm leading-relaxed text-ink/60">{t("aboutP1")}</p>
<p className="mt-4 text-sm leading-relaxed text-ink/60">{t("aboutP2")}</p>
          <a
            href="#"
            className="mt-6 inline-block rounded-full bg-primary px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
          >
            {t("learnMore")}
          </a>
        </div>

        <img
          src="/images/gallery/image 7.svg"
          alt="Warehouse"
          className="aspect-[4/3] w-full rounded-card object-cover"
          onError={(e) => { e.currentTarget.style.background = "#e5e5e5"; }}
        />
      </div>
    </section>
  );
}
