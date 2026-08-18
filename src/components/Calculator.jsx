import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

const SIZES = { Доска: "50x150x6000", Брус: "100x150x6000", Брусок: "50x50x3000" };
const BASE_PRICE = { Доска: 75, Брус: 120, Брусок: 60 };
const CATEGORY_LABELS = {
  ru: { Доска: "Доска", Брус: "Брус", Брусок: "Брусок" },
  uz: { Доска: "Doska", Брус: "Brus", Брусок: "Bruso'k" },
  en: { Доска: "Boards", Брус: "Timber", Брусок: "Batten" },
};
const WOOD_LABELS = {
  ru: ["Сосна", "Ель", "Лиственница"],
  uz: ["Qarag'ay", "Yel", "Listvenitsa"],
  en: ["Pine", "Spruce", "Larch"],
};

export default function Calculator() {
  const { t, lang } = useLanguage();
  const [category, setCategory] = useState("Доска");
  const [unit, setUnit] = useState("pcs");
  const [qty, setQty] = useState(1000);
  const { addToCart } = useModal();
  const navigate = useNavigate();

  const total = useMemo(() => {
    const base = BASE_PRICE[category] ?? 75;
    return unit === "pcs" ? base * qty : base * qty * 10;
  }, [category, unit, qty]);

  const handleOrder = () => {
    addToCart({
      id: `calc-${category}-${unit}`,
      title: `${CATEGORY_LABELS[lang][category]} (${t("calcTitle")})`,
      size: SIZES[category],
      image: "/images/gallery/image 1.svg",
      price: total,
      unit: unit === "pcs" ? "pcs" : "m3",
      qty: 1,
    });
    navigate("/cart");
  };

  return (
    <section id="calculator" className="mx-auto max-w-container px-6 py-8 scroll-mt-24">
      <div className="grid overflow-hidden rounded-card bg-surface lg:grid-cols-2">
        <img
          src="/images/gallery/image.svg"
          alt="Lumber measurement"
          className="hidden h-full w-full object-cover lg:block"
          onError={(e) => { e.currentTarget.style.background = "#e5e5e5"; }}
        />

        <div className="p-6 sm:p-10">
          <h2 className="text-2xl font-black text-ink sm:text-3xl">{t("calcTitle")}</h2>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <Field label={t("calcCategory")}>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none"
              >
                {Object.keys(SIZES).map((cKey) => (
                  <option key={cKey} value={cKey}>{CATEGORY_LABELS[lang][cKey]}</option>
                ))}
              </select>
            </Field>
            <Field label={t("calcWood")}>
              <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none">
                <option>{t("calcSelectMaterial")}</option>
                {WOOD_LABELS[lang].map((w) => (
                  <option key={w}>{w}</option>
                ))}
              </select>
            </Field>
            <Field label={t("calcSize")}>
              <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none">
                <option>{SIZES[category]}</option>
              </select>
            </Field>
            <Field label={t("calcQuantity")}>
              <div className="flex items-center gap-2">
                <div className="flex overflow-hidden rounded-lg border border-gray-200 bg-white text-xs font-semibold">
                  <button
                    onClick={() => setUnit("m3")}
                    className={`px-2.5 py-3 ${unit === "m3" ? "text-primary" : "text-ink/50"}`}
                  >
                    {t("cubicMeter")}
                  </button>
                  <button
                    onClick={() => setUnit("pcs")}
                    className={`border-l border-gray-200 px-2.5 py-3 ${unit === "pcs" ? "bg-primary/10 text-primary" : "text-ink/50"}`}
                  >
                    {t("pcs")}
                  </button>
                </div>
                <button
                  onClick={() => setQty((q) => Math.max(0, q - 100))}
                  className="flex h-11 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white"
                >
                  <Minus size={14} />
                </button>
                <input
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value.replace(/\D/g, "")) || 0)}
                  className="h-11 w-full rounded-lg border border-gray-200 bg-white px-2 text-center text-sm font-semibold outline-none"
                />
                <button
                  onClick={() => setQty((q) => q + 100)}
                  className="flex h-11 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white"
                >
                  <Plus size={14} />
                </button>
              </div>
            </Field>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-card bg-primary px-6 py-5">
            <div className="text-white">
              <span className="text-sm opacity-90">{t("calcCost")} </span>
              <span className="whitespace-nowrap text-xl font-extrabold">{total.toLocaleString("ru-RU")} ₽</span>
            </div>
            <button onClick={handleOrder} className="rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wide text-ink transition hover:bg-ink hover:text-white">
              {t("goToCart")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <div className="mb-1.5 text-xs text-ink/50">{label}</div>
      {children}
    </div>
  );
}
