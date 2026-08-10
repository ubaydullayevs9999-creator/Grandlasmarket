import { useState } from "react";
import ModalShell from "./ModalShell";
import { useModal } from "../../context/ModalContext";
import { useLanguage } from "../../context/LanguageContext";

export default function CallbackModal() {
  const { closeModal, openModal } = useModal();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !agree) return;
    closeModal();
    openModal("orderConfirmed");
  };

  return (
    <ModalShell onClose={closeModal}>
      <h3 className="text-2xl font-extrabold text-ink">{t("callbackModalTitle")}</h3>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <input
          type="text"
          placeholder={t("yourNamePlaceholder")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <input
          type="tel"
          placeholder="+7 (___) ___ - __ - __"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <label className="flex items-start gap-2 text-xs text-gray-500">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 accent-primary"
          />
          {t("agreeTo")}{" "}
          <span className="cursor-pointer underline">{t("personalDataProcessing")}</span>
        </label>
        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
        >
          {t("callMeBack")}
        </button>
      </form>
    </ModalShell>
  );
}
