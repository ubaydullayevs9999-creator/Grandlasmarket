import { CreditCard, Wallet, Building2, ShieldCheck } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useLanguage } from "../context/LanguageContext";

const METHODS = [
  { icon: CreditCard, titleKey: "payMethod1", textKey: "payMethod1Text" },
  { icon: Wallet, titleKey: "payMethod2", textKey: "payMethod2Text" },
  { icon: Building2, titleKey: "payMethod3", textKey: "payMethod3Text" },
];

export default function PaymentPage() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("payment") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("paymentTitle")}</h1>
<p className="mt-3 max-w-2xl text-ink/60">{t("paymentIntro")}</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {METHODS.map((m) => (
          <div key={m.titleKey} className="rounded-card bg-surface p-6">
            <m.icon size={26} className="text-primary" />
            <div className="mt-4 font-bold text-ink">{t(m.titleKey)}</div>
            <div className="mt-2 text-sm text-ink/60">{t(m.textKey)}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-start gap-4 rounded-card border border-gray-100 p-6">
        <ShieldCheck size={24} className="shrink-0 text-primary" />
        <div>
          <div className="font-bold text-ink">{t("paymentSecurity")}</div>
<p className="mt-1 text-sm text-ink/60">{t("paymentSecurityText")}</p>
        </div>
      </div>
    </div>
  );
}
