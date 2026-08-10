import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";
import { newsArticles } from "../data/siteData";

export default function NewsPage() {
  const { t, tr } = useLanguage();
  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("news") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("newsTitle")}</h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {newsArticles.map((a) => (
          <Link key={a.id} to={`/news/${a.id}`} className="overflow-hidden rounded-card border border-gray-100 transition hover:shadow-lg">
            <div className="aspect-[16/10] overflow-hidden bg-surface">
              <img
                src={a.image}
                alt={tr(a, "title")}
                className="h-full w-full object-cover"
                onError={(e) => { e.currentTarget.style.opacity = 0; }}
              />
            </div>
            <div className="p-5">
              <div className="text-xs text-ink/40">{a.date}</div>
              <h2 className="mt-2 font-bold text-ink">{tr(a, "title")}</h2>
              <p className="mt-2 text-sm text-ink/60">{tr(a, "excerpt")}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
