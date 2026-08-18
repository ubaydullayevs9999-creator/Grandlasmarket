import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

const DELIVERY_METHODS = [
  { id: "courier", labelKey: "deliveryCourierLabel", label: "Курьером по Москве и МО", price: 1500 },
  { id: "pickup", labelKey: "pickupLabel", label: "Самовывоз со склада", price: 0 },
];

const PAYMENT_METHODS = [
  { id: "card", labelKey: "payCard", label: "Банковской картой онлайн" },
  { id: "cash", labelKey: "payCash", label: "Наличными при получении" },
  { id: "invoice", labelKey: "payInvoice", label: "Безналичный расчёт (для юр. лиц)" },
];

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useModal();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [delivery, setDelivery] = useState("courier");
  const [payment, setPayment] = useState("card");

  if (cartItems.length === 0) return <Navigate to="/cart" replace />;

  const deliveryPrice = DELIVERY_METHODS.find((d) => d.id === delivery)?.price || 0;
  const total = cartTotal + deliveryPrice;

  const TELEGRAM_BOT_TOKEN = "8946626701:AAFd0NQgv9V9LOHPGtk_BdR99Kl3GKELa5s";
  const TELEGRAM_CHAT_ID = "8808338284";

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Buyurtma tafsilotlarini matn ko'rinishida tayyorlash (botga avtomatik yuborish uchun)
    const orderText = [
      "🛒 Yangi buyurtma / Новый заказ",
      "",
      `Ism / Имя: ${name}`,
      `Telefon / Телефон: ${phone}`,
      delivery === "courier" ? `Manzil / Адрес: ${address}` : "Samovyvoz / Самовывоз со склада",
      `To'lov / Оплата: ${PAYMENT_METHODS.find((p) => p.id === payment)?.label}`,
      "",
      ...cartItems.map((i) => `• ${i.title} × ${i.qty} — ${(i.price * i.qty).toLocaleString("ru-RU")} ₽`),
      "",
      `Jami / Итого: ${total.toLocaleString("ru-RU")} ₽`,
      comment ? `Izoh / Комментарий: ${comment}` : "",
    ].filter(Boolean).join("\n");

    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: orderText }),
      });
    } catch (err) {
      // Internet yo'q yoki boshqa xato bo'lsa ham, foydalanuvchi tajribasini to'xtatmaymiz
      console.error("Telegram yuborishda xato:", err);
    }

    clearCart();
    navigate("/", { replace: true });
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
  };

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("cart"), to: "/cart" }, { label: t("checkout") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("checkout")}</h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-8 lg:flex-row">
        <div className="flex-1 space-y-8">
          <div>
            <h2 className="font-bold text-ink">{t("contactData")}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("yourName")}
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (___) ___ - __ - __"
                className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <h2 className="font-bold text-ink">{t("deliveryMethod")}</h2>
            <div className="mt-4 space-y-2">
              {DELIVERY_METHODS.map((d) => (
                <label
                  key={d.id}
                  className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-sm ${
                    delivery === d.id ? "border-primary bg-surface" : "border-gray-200"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={delivery === d.id}
                      onChange={() => setDelivery(d.id)}
                      className="accent-primary"
                    />
                    {t(d.labelKey)}
                  </span>
                  <span className="font-semibold text-ink/70">
                    <span className="whitespace-nowrap">{d.price ? `${d.price.toLocaleString("ru-RU")} ₽` : t("freeDelivery")}</span>
                  </span>
                </label>
              ))}
            </div>
            {delivery === "courier" && (
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t("deliveryAddress")}
                className="mt-3 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            )}
          </div>

          <div>
            <h2 className="font-bold text-ink">{t("paymentMethod")}</h2>
            <div className="mt-4 space-y-2">
              {PAYMENT_METHODS.map((p) => (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm ${
                    payment === p.id ? "border-primary bg-surface" : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === p.id}
                    onChange={() => setPayment(p.id)}
                    className="accent-primary"
                  />
                  {t(p.labelKey)}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-bold text-ink">{t("orderComment")}</h2>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t("optional")}
              className="mt-4 w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        <aside className="w-full shrink-0 rounded-card bg-surface p-6 lg:w-80">
          <h3 className="font-bold text-ink">{t("yourOrder")}</h3>
          <div className="mt-4 space-y-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm text-ink/70">
                <span className="pr-2">{item.title} × {item.qty}</span>
                <span className="shrink-0 font-semibold text-ink">
                  <span className="whitespace-nowrap">{(item.price * item.qty).toLocaleString("ru-RU")} ₽</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 text-sm text-ink/60">
            <span>{t("deliveryLabel")}</span>
            <span className="whitespace-nowrap">{deliveryPrice ? `${deliveryPrice.toLocaleString("ru-RU")} ₽` : t("freeDelivery")}</span>
          </div>
          <div className="mt-2 flex justify-between text-lg font-extrabold text-ink">
            <span>{t("total")}</span>
            <span className="whitespace-nowrap">{total.toLocaleString("ru-RU")} ₽</span>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-primary py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
          >
            {t("confirmOrder")}
          </button>
          <p className="mt-3 text-center text-xs text-ink/40">
            Ma'lumotlar avtomatik ravishda menejerga yuboriladi
          </p>
        </aside>
      </form>
    </div>
  );
}
