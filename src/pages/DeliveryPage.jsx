import { Truck, Clock, MapPin, PackageCheck } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";

const ZONES = [
  { zoneKey: "mkadZone1", price: "1 500 ₽", timeKey: "days12" },
  { zoneKey: "mkadZone2", price: "2 500 ₽", timeKey: "days12" },
  { zoneKey: "mkadZone3", price: "3 500 ₽", timeKey: "days23" },
  { zoneKey: "mkadZone4", price: null, timeKey: "byAgreement" },
];

export default function DeliveryPage() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("delivery") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("delivery")}</h1>
<p className="mt-3 max-w-2xl text-ink/60">{t("deliveryIntro")}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <Feature icon={Truck} title={t("ownFleet")} text={t("ownFleetText")} />
        <Feature icon={Clock} title={t("fastTerms")} text={t("fastTermsText")} />
        <Feature icon={PackageCheck} title={t("carefulLoading")} text={t("carefulLoadingText")} />
      </div>

      <div className="mt-12 overflow-x-auto rounded-card border border-gray-100">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-surface text-ink/60">
            <tr>
              <th className="px-5 py-3 font-semibold">{t("deliveryZones")}</th>
              <th className="px-5 py-3 font-semibold">{t("deliveryCost")}</th>
              <th className="px-5 py-3 font-semibold">{t("deliveryTime")}</th>
            </tr>
          </thead>
          <tbody>
            {ZONES.map((z) => (
              <tr key={z.zoneKey} className="border-t border-gray-100">
                <td className="flex items-center gap-2 px-5 py-3 font-semibold text-ink">
                  <MapPin size={14} className="text-primary" /> {t(z.zoneKey)}
                </td>
                <td className="px-5 py-3 text-ink/70">{z.price ?? t("byAgreement")}</td>
                <td className="px-5 py-3 text-ink/70">{t(z.timeKey)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

<p className="mt-6 text-sm text-ink/50">{t("deliveryNote")}</p>
    </div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="rounded-card bg-surface p-5">
      <Icon size={22} className="text-primary" />
      <div className="mt-3 font-bold text-ink">{title}</div>
      <div className="mt-1 text-sm text-ink/60">{text}</div>
    </div>
  );
}
