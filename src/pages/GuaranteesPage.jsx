import { ShieldCheck, BadgeCheck, RotateCcw, FileCheck } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";

const GUARANTEES = [
  { icon: BadgeCheck, titleKey: "guarantee1Title", textKey: "guarantee1Text" },
  { icon: FileCheck, titleKey: "guarantee2Title", textKey: "guarantee2Text" },
  { icon: RotateCcw, titleKey: "guarantee3Title", textKey: "guarantee3Text" },
  { icon: ShieldCheck, titleKey: "guarantee4Title", textKey: "guarantee4Text" },
];

export default function GuaranteesPage() {
  const { t } = useLanguage();
  return (
    <div>
      <div className="relative h-64 w-full overflow-hidden sm:h-80">
        <img
          src="/images/pages/guarantees-hero.svg"
          alt={t("guaranteesTitle")}
          className="h-full w-full object-cover"
          onError={(e) => { e.currentTarget.style.opacity = 0; }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-container px-6">
            <h1 className="text-3xl font-black text-white sm:text-4xl">{t("guaranteesTitle")}</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-container px-6 py-8">
        <Breadcrumbs items={[{ label: t("guarantees") }]} />

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {GUARANTEES.map((g) => (
            <div key={g.titleKey} className="rounded-card border border-gray-100 p-6">
              <g.icon size={26} className="text-primary" />
              <h2 className="mt-4 font-bold text-ink">{t(g.titleKey)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{t(g.textKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
