import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import FilterSidebar from "../components/FilterSidebar";
import CatalogProductCard from "../components/CatalogProductCard";
import { catalogProducts } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const SORT_KEYS = [
  { id: "popular", key: "sortPopular" },
  { id: "price_asc", key: "sortPriceAsc" },
  { id: "price_desc", key: "sortPriceDesc" },
];

export default function CatalogPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedWood, setSelectedWood] = useState([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  const toggleCategory = (slug) =>
    setSelectedCategories((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));
  const toggleWood = (w) =>
    setSelectedWood((s) => (s.includes(w) ? s.filter((x) => x !== w) : [...s, w]));
  const onPriceChange = (which, val) => (which === "min" ? setPriceMin(val) : setPriceMax(val));

  const filtered = useMemo(() => {
    let list = [...catalogProducts];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.size.toLowerCase().includes(q)
      );
    }
    if (selectedCategories.length) list = list.filter((p) => selectedCategories.includes(p.categorySlug));
    if (selectedWood.length) list = list.filter((p) => selectedWood.includes(p.wood));
    if (priceMin) list = list.filter((p) => p.price >= Number(priceMin));
    if (priceMax) list = list.filter((p) => p.price <= Number(priceMax));
    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [query, selectedCategories, selectedWood, priceMin, priceMax, sort]);

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <PromoBanner />

      <Breadcrumbs items={[{ label: t("catalog") }]} />

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-black text-ink sm:text-4xl">{t("catalogProductsTitle")}</h1>
        <button
          onClick={() => setMobileFiltersOpen((o) => !o)}
          className="flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wide lg:hidden"
        >
          <SlidersHorizontal size={14} /> {t("filters")}
        </button>
      </div>

      <form onSubmit={handleSearchSubmit} className="mt-6 flex items-center gap-3 rounded-card border border-gray-200 px-5 py-4">
        <Search size={18} className="shrink-0 text-ink/40" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full text-sm outline-none"
        />
      </form>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <div className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block`}>
          <FilterSidebar
            selectedCategories={selectedCategories}
            onToggleCategory={toggleCategory}
            selectedWood={selectedWood}
            onToggleWood={toggleWood}
            priceMin={priceMin}
            priceMax={priceMax}
            onPriceChange={onPriceChange}
          />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-ink/50">{t("itemsFound")}: {filtered.length}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none"
            >
              {SORT_KEYS.map((s) => (
                <option key={s.id} value={s.id}>{t(s.key)}</option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-10 text-center text-ink/50">{t("nothingFound")}</p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <CatalogProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PromoBanner() {
  const { t } = useLanguage();
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-6 rounded-card bg-surface px-6 py-8 sm:px-10">
      <div>
        <h2 className="text-xl font-bold text-ink sm:text-2xl">{t("promoTitle")}</h2>
        <div className="mt-4 inline-block rounded-lg bg-white px-6 py-3 text-lg font-black uppercase text-primary shadow-sm">
          {t("promoBadge")}
        </div>
        <p className="mt-3 text-sm text-ink/50">{t("promoCondition")}</p>
      </div>
      <img
        src="/images/icons/gvozdi-podarok.svg"
        alt={t("promoBadge")}
        className="h-32 w-32 shrink-0 object-contain sm:h-40 sm:w-40"
        onError={(e) => { e.currentTarget.style.display = "none"; }}
      />
    </div>
  );
}
