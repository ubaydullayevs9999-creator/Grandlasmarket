import { useLanguage } from "../context/LanguageContext";

export default function BrandBanner() {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-container px-6">
      <div className="rounded-card bg-surface px-6 py-10 sm:px-12 sm:py-14">
        <div className="text-3xl font-black leading-none text-primary sm:text-5xl">
          GRANDLESMARKET
        </div>
        <div className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
          {t("brandTitle")}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/70 sm:text-base">
{t("brandText")}
        </p>
      </div>
    </section>
  );
}
