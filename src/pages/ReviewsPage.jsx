import { ThumbsUp, ThumbsDown } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";
import { reviews } from "../data/siteData";
import { useModal } from "../context/ModalContext";

export default function ReviewsPage() {
  const { openModal } = useModal();
  const { t, tr } = useLanguage();

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("reviews") }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-black text-ink sm:text-4xl">{t("reviewsTitle")}</h1>
        <button
          onClick={() => openModal("review")}
          className="rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
        >
          {t("leaveReview")}
        </button>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-card border border-gray-100 p-6">
            <div className="flex items-center gap-3">
              <img
                src={r.avatar}
                alt={r.name}
                className="h-12 w-12 shrink-0 rounded-full object-cover"
                onError={(e) => { e.currentTarget.style.background = "#e5e5e5"; }}
              />
              <div>
                <div className="font-bold text-ink">{r.name}</div>
                <div className="text-xs text-ink/40">{r.date}</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{tr(r, "text")}</p>
            <div className="mt-4 flex items-center gap-4 text-sm text-ink/50">
              <span className="flex items-center gap-1.5">
                <ThumbsUp size={14} /> {r.likes}
              </span>
              <span className="flex items-center gap-1.5">
                <ThumbsDown size={14} /> {r.dislikes}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
