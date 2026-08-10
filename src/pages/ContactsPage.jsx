import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Breadcrumbs from "../components/Breadcrumbs";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

export default function ContactsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { openModal } = useModal();
  const { t } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    openModal("orderConfirmed");
    setName("");
    setPhone("");
  };

  return (
    <div className="mx-auto max-w-container px-6 py-8">
      <Breadcrumbs items={[{ label: t("contacts") }]} />
      <h1 className="mt-4 text-3xl font-black text-ink sm:text-4xl">{t("contactsTitle")}</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <InfoRow icon={MapPin} title={t("mainOffice")} text="Москва, Будайский проезд, дом 3, этаж 1" />
          <InfoRow icon={MapPin} title={t("salesWarehouse")} text="Химки, ул. Рабочая, дом 2" />
          <InfoRow icon={Phone} title={t("phones")} text="8 (495) 970-45-62 / +7 (915) 202-72-57" />
          <InfoRow icon={Mail} title={t("email")} text="grandlesmarket@mail.ru" />
          <InfoRow icon={Clock} title={t("workHours")} text="с 09:00 до 20:00 без выходных" />

          <div className="grid gap-4 sm:grid-cols-2">
            <img
              src="/images/pages/contacts-map.svg"
              alt="Map"
              className="aspect-video w-full rounded-card object-cover"
              onError={(e) => { e.currentTarget.style.opacity = 0; }}
            />
            <img
              src="/images/pages/contacts-office.svg"
              alt="Office"
              className="aspect-video w-full rounded-card object-cover"
              onError={(e) => { e.currentTarget.style.opacity = 0; }}
            />
          </div>
        </div>

        <div className="rounded-card bg-surface p-6 sm:p-10">
          <h2 className="text-xl font-black text-ink">{t("writeToUs")}</h2>
<p className="mt-2 text-sm text-ink/60">{t("contactManagerText")}</p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("yourNamePlaceholder")}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-primary"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (___) ___ - __ - __"
              className="rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-primary"
            />
            <textarea
              rows={4}
              placeholder={t("yourMessage")}
              className="resize-none rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-primary py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary-dark"
            >
              {t("send")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, title, text }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-primary">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-xs text-ink/40">{title}</div>
        <div className="font-semibold text-ink">{text}</div>
      </div>
    </div>
  );
}
