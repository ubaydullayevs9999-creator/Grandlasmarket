import { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import FilterSidebar from "../components/FilterSidebar";
import CatalogProductCard from "../components/CatalogProductCard";
import { categories, catalogProducts, woodTypes } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const SORT_KEYS = [
  { id: "popular", key: "sortPopular" },
  { id: "price_asc", key: "sortPriceAsc" },
  { id: "price_desc", key: "sortPriceDesc" },
];

export default function CategoryPage() {
  const { t, tr } = useLanguage();
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);

  const [selectedWood, setSelectedWood] = useState([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleWood = (w) =>
    setSelectedWood((s) => (s.includes(w) ? s.filter((x) => x !== w) : [...s, w]));
  const onPriceChange = (which, val) => (which === "min" ? setPriceMin(val) : setPriceMax(val));

  const filtered = useMemo(() => {
    let list = catalogProducts.filter((p) => p.categorySlug === slug);
    if (selectedWood.length) list = list.filter((p) => selectedWood.includes(p.wood));
    if (priceMin) list = list.filter((p) => p.price >= Number(priceMin));
    if (priceMax) list = list.filter((p) => p.price <= Number(priceMax));
    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [slug, selectedWood, priceMin, priceMax, sort]);

  if (!category) return <Navigate to="/catalog" replace />;

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("catalog"), to: "/catalog" }, { label: tr(category, "title") }]} />

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-black text-ink sm:text-4xl">{tr(category, "title")}</h1>
        <button
          onClick={() => setMobileFiltersOpen((o) => !o)}
          className="flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wide lg:hidden"
        >
          <SlidersHorizontal size={14} /> {t("filters")}
        </button>
      </div>

      {/* Other categories quick nav */}
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/catalog/${c.slug}`}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              c.slug === slug
                ? "border-primary bg-primary text-white"
                : "border-gray-200 text-ink/60 hover:border-primary hover:text-primary"
            }`}
          >
            {tr(c, "title")}
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <div className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block`}>
          <FilterSidebar
            showCategories={false}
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
            <p className="mt-10 text-center text-ink/50">{t("productsInThisCategory")}</p>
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
