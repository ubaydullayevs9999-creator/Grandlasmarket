import { useState } from "react";
import { Minus, Plus, ArrowUpRight } from "lucide-react";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const [unit, setUnit] = useState("m3"); // m3 | pcs
  const { addToCart, openModal } = useModal();
  const { t, tr } = useLanguage();

  return (
    <div className="grid gap-6 rounded-card bg-surface p-6 sm:grid-cols-2 sm:p-8">
      <div className="flex items-center justify-center">
        <img
          src={product.image}
          alt={tr(product, "title")}
          className="max-h-56 w-full object-contain"
          onError={(e) => { e.currentTarget.style.opacity = 0; }}
        />
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {product.badges.map((b) => (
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

        <h3 className="mt-3 text-xl font-bold text-ink">{tr(product, "title")}</h3>
        <p className="text-sm text-ink/50">{product.size}</p>

        <div className="mt-4 flex items-center gap-3">
          <span className="text-sm text-ink/60">{t("quantity")}:</span>
          <div className="flex items-center gap-3 rounded-full border border-gray-200 px-3 py-1">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t("minus")}>
              <Minus size={14} />
            </button>
            <span className="w-4 text-center text-sm font-semibold">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label={t("plus")}>
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-ink/60">{t("priceFor")}</span>
          <div className="flex overflow-hidden rounded-full border border-gray-200 text-xs font-semibold">
            <button
              onClick={() => setUnit("m3")}
              className={`px-3 py-1.5 ${unit === "m3" ? "bg-primary/10 text-primary" : "text-ink/60"}`}
            >
              {t("cubicMeter")}
            </button>
            <button
              onClick={() => setUnit("pcs")}
              className={`px-3 py-1.5 ${unit === "pcs" ? "bg-primary/10 text-primary" : "text-ink/60"}`}
            >
              {t("pcs")}
            </button>
          </div>
          <span className="whitespace-nowrap text-xl font-extrabold text-ink">
            {(product.price * qty).toLocaleString("ru-RU")} ₽
          </span>
          {product.oldPrice && (
            <span className="whitespace-nowrap text-sm text-ink/30 line-through">
              {product.oldPrice.toLocaleString("ru-RU")} ₽
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <button
            onClick={() => addToCart(product)}
            className="rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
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
      </div>
    </div>
  );
}
