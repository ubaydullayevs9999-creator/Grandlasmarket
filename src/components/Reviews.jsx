import { ThumbsUp, ThumbsDown } from "lucide-react";
import { reviews } from "../data/siteData";
import { Link } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function Reviews() {
  const { openModal } = useModal();
  const { t, tr } = useLanguage();

  return (
    <section className="mx-auto max-w-container px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-ink sm:text-4xl">{t("reviewsTitle")}</h2>
          <p className="mt-2 text-ink/60">
{t("reviewsTitle")}
          </p>
        </div>
        <Link
          to="/reviews"
          className="rounded-full border border-ink/20 px-6 py-3 text-xs font-bold uppercase tracking-wide transition hover:border-primary hover:text-primary"
        >
          {t("reviewsTitle")}
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-card border border-gray-100 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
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
              <div className="flex shrink-0 items-center gap-3 text-xs text-ink/50">
                
                <span className="flex items-center gap-1"><ThumbsUp size={14} /> {r.likes}</span>
                <span className="flex items-center gap-1"><ThumbsDown size={14} /> {r.dislikes}</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{tr(r, "text")}</p>

          </div>
        ))}
      </div>
    </section>
  );
}
