import { categories, woodTypes, woodTypesUz, woodTypesEn } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function FilterSidebar({
  selectedCategories = [],
  onToggleCategory,
  selectedWood = [],
  onToggleWood,
  priceMin,
  priceMax,
  onPriceChange,
  showCategories = true,
}) {
  const { t, tr, lang } = useLanguage();
  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="rounded-card bg-surface p-5">
        <h3 className="font-bold text-ink">{t("filters")}</h3>

        {showCategories && (
          <div className="mt-5 border-t border-gray-200 pt-4">
            <div className="mb-2 text-sm font-semibold text-ink/70">{t("category")}</div>
            <div className="flex max-h-56 flex-col gap-2 overflow-y-auto pr-1">
              {categories.map((c) => (
                <label key={c.slug} className="flex items-center gap-2 text-sm text-ink/70">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(c.slug)}
                    onChange={() => onToggleCategory?.(c.slug)}
                    className="accent-primary"
                  />
                  {tr(c, "title")}
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 border-t border-gray-200 pt-4">
          <div className="mb-2 text-sm font-semibold text-ink/70">{t("wood")}</div>
          <div className="flex flex-col gap-2">
            {woodTypes.map((w, i) => (
              <label key={w} className="flex items-center gap-2 text-sm text-ink/70">
                <input
                  type="checkbox"
                  checked={selectedWood.includes(w)}
                  onChange={() => onToggleWood?.(w)}
                  className="accent-primary"
                />
                {lang === "uz" ? woodTypesUz[i] : lang === "en" ? woodTypesEn[i] : w}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-gray-200 pt-4">
          <div className="mb-2 text-sm font-semibold text-ink/70">{t("priceLabel")}</div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder={t("priceFrom")}
              value={priceMin}
              onChange={(e) => onPriceChange?.("min", e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
            />
            <input
              type="number"
              placeholder={t("priceTo")}
              value={priceMax}
              onChange={(e) => onPriceChange?.("max", e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
