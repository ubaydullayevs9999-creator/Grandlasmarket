import { useParams, Navigate, Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";
import { newsArticles } from "../data/siteData";

export default function ArticlePage() {
  const { t, tr } = useLanguage();
  const { id } = useParams();
  const article = newsArticles.find((a) => String(a.id) === id);

  if (!article) return <Navigate to="/news" replace />;

  const others = newsArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("news"), to: "/news" }, { label: tr(article, "title") }]} />

      <article className="mx-auto mt-6 max-w-3xl">
        <div className="text-xs text-ink/40">{article.date}</div>
        <h1 className="mt-2 text-2xl font-black text-ink sm:text-4xl">{tr(article, "title")}</h1>

        <div className="mt-6 aspect-[16/9] overflow-hidden rounded-card bg-surface">
          <img
            src={article.image}
            alt={tr(article, "title")}
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.opacity = 0; }}
          />
        </div>

        <div className="mt-8 space-y-4 text-ink/70">
          <p className="text-lg font-semibold text-ink">{tr(article, "excerpt")}</p>
          <p>{t("articleBody1")}</p>
          <p>{t("articleBody2")}</p>
        </div>
      </article>

      {others.length > 0 && (
        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-xl font-black text-ink">{t("otherArticles")}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((a) => (
              <Link
                key={a.id}
                to={`/news/${a.id}`}
                className="overflow-hidden rounded-card border border-gray-100"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={a.image}
                    alt={tr(a, "title")}
                    className="h-full w-full object-cover"
                    onError={(e) => { e.currentTarget.style.opacity = 0; }}
                  />
                </div>
                <div className="p-3">
                  <div className="text-xs text-ink/40">{a.date}</div>
                  <div className="mt-1 text-sm font-bold text-ink">{tr(a, "title")}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
