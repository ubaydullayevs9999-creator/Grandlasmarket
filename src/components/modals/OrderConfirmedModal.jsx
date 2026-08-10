import { RotateCcw } from "lucide-react";
import ModalShell from "./ModalShell";
import { useModal } from "../../context/ModalContext";
import { useLanguage } from "../../context/LanguageContext";

export default function OrderConfirmedModal() {
  const { closeModal } = useModal();
  const { t } = useLanguage();

  return (
    <ModalShell onClose={closeModal}>
      <h3 className="text-2xl font-extrabold text-primary">{t("thankYou")}</h3>
      <p className="mt-3 text-sm text-gray-600">{t("reviewAdded")}</p>
      <button
        onClick={closeModal}
        className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
      >
        <RotateCcw size={16} />
        {t("backToShopping")}
      </button>
    </ModalShell>
  );
}
