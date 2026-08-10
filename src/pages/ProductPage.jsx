import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Minus, Plus, ArrowUpRight, Truck, ShieldCheck, Package } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import CatalogProductCard from "../components/CatalogProductCard";
import { catalogProducts, categories } from "../data/siteData";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProductPage() {
  const { id } = useParams();
  const product = catalogProducts.find((p) => String(p.id) === id);
  const { addToCart, openModal } = useModal();
  const { t, tr } = useLanguage();
  const [qty, setQty] = useState(1);

  if (!product) return <Navigate to="/catalog" replace />;

  const category = categories.find((c) => c.slug === product.categorySlug);
  const related = catalogProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs
        items={[
          { label: t("catalog"), to: "/catalog" },
          ...(category ? [{ label: tr(category, "title"), to: `/catalog/${category.slug}` }] : []),
          { label: tr(product, "title") },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-card bg-surface">
          <img
            src={product.image}
            alt={tr(product, "title")}
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.opacity = 0; }}
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {product.badges?.map((b) => (
              <span
                key={b.text}
                className={
                  b.type === "solid"
                    ? "rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-white"
                    : "rounded-full border border-ink/20 px-3 py-1 text-[11px] font-bold text-ink/70"
                }
              >
                {tr(b, "text")}
              </span>
            ))}
          </div>

          <h1 className="mt-3 text-3xl font-black text-ink">{tr(product, "title")}</h1>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink/60">
            <span>{t("size")}: <b className="text-ink">{product.size}</b></span>
            {product.wood && <span>{t("wood")}: <b className="text-ink">{tr(product, "wood")}</b></span>}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-extrabold text-ink">
              {(product.price * qty).toLocaleString("ru-RU")} ₽
            </span>
            {product.oldPrice && (
              <span className="text-lg text-ink/30 line-through">
                {product.oldPrice.toLocaleString("ru-RU")} ₽
              </span>
            )}
            <span className="text-sm text-ink/40">/ {product.unit}</span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-sm text-ink/60">{t("quantity")}:</span>
            <div className="flex items-center gap-3 rounded-full border border-gray-200 px-3 py-1.5">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t("minus")}>
                <Minus size={16} />
              </button>
              <span className="w-6 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label={t("plus")}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button
              onClick={() => addToCart({ ...product, qty })}
              className="rounded-full bg-primary px-8 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
            >
              {t("addToCart")}
            </button>
            <button
              onClick={() => openModal("buyOneClick", { product })}
              className="flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-ink hover:text-primary"
            >
              {t("buyOneClick")} <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="mt-8 grid gap-3 border-t border-gray-100 pt-6 text-sm text-ink/70 sm:grid-cols-3">
            <div className="flex items-center gap-2"><Truck size={18} className="text-primary" /> {t("delivery_courier")}</div>
            <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-primary" /> {t("qualityGuarantee")}</div>
            <div className="flex items-center gap-2"><Package size={18} className="text-primary" /> {t("ownWarehouse")}</div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-black text-ink">{t("similarProducts")}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {related.map((p) => (
              <CatalogProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <Link to="/catalog" className="mt-10 inline-block text-sm font-semibold text-primary hover:underline">
        ← {t("backToCatalog")}
      </Link>
    </div>
  );
}
