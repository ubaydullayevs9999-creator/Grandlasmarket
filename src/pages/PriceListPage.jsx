import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";
import { catalogProducts, categories } from "../data/siteData";

export default function PriceListPage() {
  const { t, tr } = useLanguage();
  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("priceList") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("priceListTitle")}</h1>
      <p className="mt-3 text-ink/60">{t("priceListTitle")} — GrandLesMarket</p>

      <div className="mt-8 overflow-x-auto rounded-card border border-gray-100">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-surface text-ink/60">
            <tr>
              <th className="px-5 py-3 font-semibold">{t("productName")}</th>
              <th className="px-5 py-3 font-semibold">{t("size")}</th>
              <th className="px-5 py-3 font-semibold">{t("wood")}</th>
              <th className="px-5 py-3 font-semibold">{t("total")}</th>
            </tr>
          </thead>
          <tbody>
            {catalogProducts.map((p) => (
              <tr key={p.id} className="border-t border-gray-100 hover:bg-surface/50">
                <td className="px-5 py-3">
                  <Link to={`/product/${p.id}`} className="font-semibold text-ink hover:text-primary">
                    {tr(p, "title")}
                  </Link>
                </td>
                <td className="px-5 py-3 text-ink/60">{p.size}</td>
                <td className="px-5 py-3 text-ink/60">{tr(p, "wood")}</td>
                <td className="px-5 py-3 font-bold text-ink">
                  {p.price.toLocaleString("ru-RU")} ₽ / {p.unit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/catalog/${c.slug}`}
            className="rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-ink/60 hover:border-primary hover:text-primary"
          >
            {tr(c, "title")}
          </Link>
        ))}
      </div>
    </div>
  );
}
