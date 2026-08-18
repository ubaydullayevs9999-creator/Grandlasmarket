import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, X, ShoppingCart } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function CartPage() {
  const { cartItems, updateCartQty, removeFromCart, cartTotal } = useModal();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-container px-6 py-16 text-center">
        <Breadcrumbs items={[{ label: t("cart") }]} />
        <div className="mx-auto mt-10 flex max-w-md flex-col items-center">
          <ShoppingCart size={56} className="text-ink/20" />
          <h1 className="mt-6 text-2xl font-black text-ink">{t("cartEmpty")}</h1>
          <p className="mt-2 text-sm text-ink/50">
            {t("cartEmptyText")}
          </p>
          <Link
            to="/catalog"
            className="mt-6 rounded-full bg-primary px-8 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
          >
            {t("goToCatalog")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("cart") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("cart")}</h1>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-4 rounded-card border border-gray-100 p-4 sm:flex-nowrap"
            >
              <Link
                to={`/product/${item.id}`}
                className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-surface"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  onError={(e) => { e.currentTarget.style.opacity = 0; }}
                />
              </Link>

              <div className="min-w-[160px] flex-1">
                <Link to={`/product/${item.id}`} className="font-bold text-ink hover:text-primary">
                  {item.title}
                </Link>
                <div className="text-xs text-ink/50">{item.size}</div>
              </div>

              <div className="flex items-center gap-3 rounded-full border border-gray-200 px-3 py-1.5">
                <button onClick={() => updateCartQty(item.id, item.qty - 1)} aria-label={t("minus")}>
                  <Minus size={14} />
                </button>
                <span className="w-5 text-center text-sm font-semibold">{item.qty}</span>
                <button onClick={() => updateCartQty(item.id, item.qty + 1)} aria-label={t("plus")}>
                  <Plus size={14} />
                </button>
              </div>

              <div className="w-28 shrink-0 text-right font-extrabold text-ink">
                <span className="whitespace-nowrap">{(item.price * item.qty).toLocaleString("ru-RU")} ₽</span>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="shrink-0 text-ink/30 hover:text-red-500"
                aria-label={t("delete")}
              >
                <X size={20} />
              </button>
            </div>
          ))}
        </div>

        <aside className="w-full shrink-0 rounded-card bg-surface p-6 lg:w-80">
          <h3 className="font-bold text-ink">{t("total")}</h3>
          <div className="mt-4 flex items-center justify-between text-sm text-ink/60">
            <span>{t("itemsCount")}</span>
            <span>{cartItems.reduce((s, i) => s + i.qty, 0)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-lg font-extrabold text-ink">
            <span>{t("sum")}</span>
            <span className="whitespace-nowrap">{cartTotal.toLocaleString("ru-RU")} ₽</span>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="mt-6 w-full rounded-full bg-primary py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
          >
            {t("goToCart")}
          </button>
          <Link
            to="/catalog"
            className="mt-3 block text-center text-xs font-semibold text-ink/50 hover:text-primary"
          >
            ← {t("continueShopping")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
