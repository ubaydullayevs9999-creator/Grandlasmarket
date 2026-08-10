import { useState } from "react";
import { Star } from "lucide-react";
import ModalShell from "./ModalShell";
import { useModal } from "../../context/ModalContext";
import { useLanguage } from "../../context/LanguageContext";

export default function ReviewModal() {
  const { closeModal, openModal } = useModal();
  const { t } = useLanguage();
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    closeModal();
    openModal("orderConfirmed");
  };

  return (
    <ModalShell onClose={closeModal}>
      <h3 className="text-2xl font-extrabold text-ink">{t("leaveReviewModalTitle")}</h3>
      <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
        {t("yourRating")}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(n)}
            >
              <Star
                size={20}
                className={
                  n <= (hover || rating)
                    ? "fill-primary text-primary"
                    : "fill-gray-200 text-gray-200"
                }
              />
            </button>
          ))}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        <input
          type="text"
          placeholder={t("yourName")}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <input
          type="email"
          placeholder={t("emailPlaceholder")}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <textarea
          placeholder={t("yourReviewPlaceholder")}
          rows={4}
          className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="mt-1 w-full rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
        >
          {t("submitReview")}
        </button>
      </form>
    </ModalShell>
  );
}
