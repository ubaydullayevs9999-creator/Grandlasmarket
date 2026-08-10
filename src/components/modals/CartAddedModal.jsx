import { useNavigate } from "react-router-dom";
import ModalShell from "./ModalShell";
import { useModal } from "../../context/ModalContext";
import { useLanguage } from "../../context/LanguageContext";

export default function CartAddedModal() {
  const { closeModal } = useModal();
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <ModalShell onClose={closeModal}>
      <h3 className="text-2xl font-extrabold text-ink">{t("productAddedTitle")}</h3>
      <p className="mt-3 text-sm text-gray-500">
{t("managerWillContact")}
      </p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => {
            closeModal();
            navigate("/cart");
          }}
          className="flex-1 rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
        >
          {t("goToCart")}
        </button>
        <button
          onClick={closeModal}
          className="flex-1 rounded-full border border-gray-200 py-3 text-sm font-bold uppercase tracking-wide text-ink transition hover:border-ink"
        >
          {t("seeMore")}
        </button>
      </div>
    </ModalShell>
  );
}
