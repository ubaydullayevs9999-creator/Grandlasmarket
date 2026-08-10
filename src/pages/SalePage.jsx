import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";
import CatalogProductCard from "../components/CatalogProductCard";
import { catalogProducts } from "../data/siteData";

export default function SalePage() {
  const { t } = useLanguage();
  const saleProducts = catalogProducts.filter((p) => p.oldPrice || p.badges?.length > 0);

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("sale") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("saleTitle")}</h1>
<p className="mt-3 max-w-2xl text-ink/60">{t("saleSubtitle")}</p>

      <div className="mt-8 rounded-card bg-surface p-6 sm:p-10">
        <h2 className="text-xl font-bold text-ink sm:text-2xl">{t("promoTitle")}</h2>
        <div className="mt-4 inline-block rounded-lg bg-white px-6 py-3 text-lg font-black uppercase text-primary shadow-sm">
          {t("promoBadge")}
        </div>
        <p className="mt-3 text-sm text-ink/50">{t("promoCondition")}</p>
      </div>

      {saleProducts.length > 0 && (
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {saleProducts.map((p) => (
            <CatalogProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
