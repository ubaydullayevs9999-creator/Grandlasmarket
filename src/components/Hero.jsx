import { useLanguage } from "../context/LanguageContext";
export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="top" className="mx-auto max-w-container px-6 pt-2">
      <div className="relative overflow-hidden rounded-card bg-surface px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Text */}
          <div>
            <h1 className="text-4xl font-black leading-tight text-ink sm:text-5xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-md text-base text-ink/70 sm:text-lg">
              {t("heroSubtitle")}
            </p>
            <a
              href="#categories"
              className="mt-8 inline-block rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
            >
              {t("goToCatalog")}
            </a>
          </div>

          {/* Image with floating badges */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <img
              src="/images/pngwing 1.svg"
              alt="Lumber"
              className="w-full rounded-card object-contain"
            />

            <FloatingBadge className="left-0 top-6 sm:-left-4">
              {t("heroLabel1")}
            </FloatingBadge>
            <FloatingBadge className="left-0 top-1/2 -translate-y-1/2 sm:-left-10">
              {t("heroLabel2")}
            </FloatingBadge>
            <FloatingBadge className="bottom-8 left-2 sm:-left-2">
              {t("heroLabel3")}
            </FloatingBadge>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingBadge({ children, className = "" }) {
  return (
    <div
      className={`absolute hidden max-w-[190px] items-center gap-2 rounded-lg bg-white px-4 py-3 text-xs font-semibold leading-snug text-ink shadow-lg sm:flex ${className}`}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
      {children}
    </div>
  );
}
