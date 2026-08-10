import { X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ModalShell({ onClose, children, className = "" }) {
  const { t } = useLanguage();
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-[420px] rounded-card bg-white p-8 shadow-2xl ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label={t("close")}
          className="absolute right-5 top-5 text-gray-300 transition hover:text-ink"
        >
          <X size={22} />
        </button>
        {children}
      </div>
    </div>
  );
}
