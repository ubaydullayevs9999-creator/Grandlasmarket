import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Breadcrumbs({ items }) {
  const { t } = useLanguage();
  // items: [{ label, to }] — oxirgi element to'siz (joriy sahifa)
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-xs text-ink/50">
      <Link to="/" className="hover:text-primary">{t("home")}</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight size={12} />
          {item.to ? (
            <Link to={item.to} className="hover:text-primary">{item.label}</Link>
          ) : (
            <span className="text-ink/70">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
