import { Link } from "react-router-dom";
import { categories } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function Categories() {
  const { t, tr } = useLanguage();
  return (
    <section id="categories" className="mx-auto max-w-container px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-ink sm:text-4xl">{t("categoriesTitle")}</h2>
          <p className="mt-2 text-ink/60">
{t("heroSubtitle")}
          </p>
        </div>
        <Link
          to="/catalog"
          className="rounded-full border border-ink/20 px-6 py-3 text-xs font-bold uppercase tracking-wide transition hover:border-primary hover:text-primary"
        >
          {t("goToCatalog")}
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/catalog/${cat.slug}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-card"
          >
            <img
              src={cat.image}
              alt={tr(cat, "title")}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              onError={(e) => { e.currentTarget.style.background = "#e5e5e5"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
            <div className="absolute bottom-4 left-4 text-white">
              <div className="text-lg font-bold">{tr(cat, "title")}</div>
              <div className="text-xs opacity-90">{cat.price}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
