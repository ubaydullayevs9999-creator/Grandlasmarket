import { Link } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function CatalogProductCard({ product }) {
  const { addToCart } = useModal();
  const { t, tr } = useLanguage();

  return (
    <div className="group flex flex-col rounded-card border border-gray-100 p-4 transition hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden rounded-lg bg-surface">
        <img
          src={product.image}
          alt={tr(product, "title")}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          onError={(e) => { e.currentTarget.style.opacity = 0; }}
        />
        {product.badges?.length > 0 && (
          <div className="absolute left-2 top-2 flex flex-col gap-1">
            {product.badges.map((b) => (
              <span
                key={b.text}
                className={
                  b.type === "solid"
                    ? "rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-white"
                    : "rounded-full border border-ink/20 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink/70"
                }
              >
                {tr(b, "text")}
              </span>
            ))}
          </div>
        )}
      </Link>

      <Link to={`/product/${product.id}`} className="mt-3 text-sm font-bold text-ink hover:text-primary">
        {tr(product, "title")}
      </Link>
      <div className="text-xs text-ink/50">{product.size}</div>
      {product.wood && <div className="text-xs text-ink/40">{tr(product, "wood")}</div>}

      <div className="mt-3 flex items-center gap-2">
        <span className="text-lg font-extrabold text-ink">
          <span className="whitespace-nowrap">{product.price.toLocaleString("ru-RU")} ₽</span>
        </span>
        {product.oldPrice && (
          <span className="text-xs text-ink/30 line-through">
            <span className="whitespace-nowrap">{product.oldPrice.toLocaleString("ru-RU")} ₽</span>
          </span>
        )}
        <span className="text-xs text-ink/40">/ {product.unit}</span>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="mt-3 rounded-full bg-primary py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
      >
        {t("addToCart")}
      </button>
    </div>
  );
}
