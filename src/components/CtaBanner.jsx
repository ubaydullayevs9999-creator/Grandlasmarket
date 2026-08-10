import { useState } from "react";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function CtaBanner() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { openModal } = useModal();
  const { t } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    openModal("orderConfirmed");
    setName("");
    setPhone("");
  };

  return (
    <section id="contacts" className="mx-auto max-w-container px-6 py-8">
      <div className="rounded-card bg-surface p-6 sm:p-10">
        <h2 className="text-xl font-black text-ink sm:text-2xl">
{t("ctaTitle")}{" "}
          <span className="text-primary">{t("ctaDiscount")}</span> {t("ctaAfter")}
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("yourNamePlaceholder")}
            className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-primary"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 (___) ___ - __ - __"
            className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="whitespace-nowrap rounded-full bg-primary px-8 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
          >
            {t("submitRequest")}
          </button>
        </form>
        <p className="mt-3 text-xs text-ink/40">
{t("ctaConsent")}
        </p>
      </div>
    </section>
  );
}
