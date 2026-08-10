import { Handshake, Wallet, Layers, Truck, Percent, Warehouse } from "lucide-react";
import { whyUs } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const ICONS = { handshake: Handshake, wallet: Wallet, layers: Layers, truck: Truck, percent: Percent, warehouse: Warehouse };

export default function WhyUs() {
  const { t, tr } = useLanguage();
  return (
    <section className="mx-auto max-w-container px-6 py-8">
      <h2 className="mx-auto max-w-3xl text-center text-xl font-bold uppercase leading-relaxed text-ink sm:text-2xl">
{t("advantageHeading")}
      </h2>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {whyUs.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <div key={item.title} className="flex items-center gap-4 rounded-card bg-surface p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
                <Icon size={26} />
              </div>
              <div>
                <div className="font-bold text-ink">{tr(item, "title")}</div>
                <div className="text-sm text-ink/60">{tr(item, "text")}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
