import { Headset, ClipboardList, Wallet, Users, Truck } from "lucide-react";
import { steps } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const ICONS = { headset: Headset, clipboard: ClipboardList, wallet: Wallet, users: Users, truck: Truck };

export default function Steps() {
  const { t, tr } = useLanguage();
  return (
    <section className="mx-auto max-w-container px-6 py-16">
      <h2 className="text-center text-3xl font-black text-ink sm:text-4xl">{t("howWeWork")}</h2>

      <div className="mt-12 grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:flex lg:items-start lg:justify-between">
        {steps.map((step, i) => {
          const Icon = ICONS[step.icon];
          return (
            <div key={step.num} className="relative flex flex-col items-center px-2 text-center lg:flex-1">
              {i < steps.length - 1 && (
                <div className="absolute left-1/2 top-9 hidden h-px w-full border-t-2 border-dashed border-primary/40 lg:block" />
              )}
              <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-surface">
                <Icon size={28} className="text-primary" />
                <span className="absolute -right-1 -top-1 text-xs font-bold text-ink/40">{step.num}</span>
              </div>
              <p className="mt-4 max-w-[160px] text-sm text-ink/70">{tr(step, "title")}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
