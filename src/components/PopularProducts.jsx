import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "../data/siteData";
import ProductCard from "./ProductCard";
import { useLanguage } from "../context/LanguageContext";

const PAGE_SIZE = 2;

export default function PopularProducts() {
  const { t } = useLanguage();
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(products.length / PAGE_SIZE);
  const visible = products.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="mx-auto max-w-container px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-ink sm:text-4xl">{t("popularTitle")}</h2>
          <p className="mt-2 text-ink/60">
{t("popularSubtitle")}
          </p>
        </div>
        <Link
          to="/catalog"
          className="rounded-full border border-ink/20 px-6 py-3 text-xs font-bold uppercase tracking-wide transition hover:border-primary hover:text-primary"
        >
          {t("goToCatalog")}
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="mt-8 flex items-center gap-6">
        <div className="h-[2px] flex-1 bg-gray-200">
          <div
            className="h-full bg-ink transition-all"
            style={{ width: `${100 / pageCount}%`, marginLeft: `${(100 / pageCount) * page}%` }}
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="text-ink/60 transition hover:text-primary disabled:opacity-30"
            aria-label={t("back")}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={page === pageCount - 1}
            className="text-ink/60 transition hover:text-primary disabled:opacity-30"
            aria-label={t("forward")}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
