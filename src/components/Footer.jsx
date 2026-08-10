import { Link } from "react-router-dom";
import { Send, Phone, MessageCircle } from "lucide-react";
import { categories } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

const BUYER_LINKS = [
  { key: "delivery", to: "/delivery" },
  { key: "payment", to: "/payment" },
  { key: "guarantees", to: "/guarantees" },
  { key: "priceList", to: "/price-list" },
  { key: "sale", to: "/sale" },
  { key: "calculator", to: "/calculator" },
];

const COMPANY_LINKS = [
  { key: "about", to: "/about" },
  { key: "about", to: "/about" },
  { key: "news", to: "/news" },
  { key: "news", to: "/news" },
  { key: "reviews", to: "/reviews" },
  { key: "contacts", to: "/contacts" },
];

export default function Footer() {
  const { t, tr } = useLanguage();
  return (
    <footer className="mx-auto max-w-container px-6 pb-8 pt-4">
      <div className="grid gap-8 border-t border-gray-100 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="font-bold text-ink">{t("catalog")}</h4>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {categories.map((c) => (
              <Link key={c.slug} to={`/catalog/${c.slug}`} className="text-sm text-ink/60 hover:text-primary">
                {tr(c, "title")}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-ink">{t("buyer")}</h4>
          <div className="mt-4 flex flex-col gap-2">
            {BUYER_LINKS.map((l, i) => (
              <Link key={l.key + i} to={l.to} className="text-sm text-ink/60 hover:text-primary">{t(l.key)}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-ink">{t("about")}</h4>
          <div className="mt-4 flex flex-col gap-2">
            {COMPANY_LINKS.map((l, i) => (
              <Link key={l.key + i} to={l.to} className="text-sm text-ink/60 hover:text-primary">{t(l.key)}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-ink">{t("contacts")}</h4>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <div className="text-ink/40">{t("mainOffice")}</div>
              <div className="text-ink/80">{t("footerAddress1")}</div>
            </div>
            <div>
              <div className="text-ink/40">{t("salesWarehouse")}</div>
              <div className="text-ink/80">{t("footerAddress2")}</div>
            </div>
            <div>
              <div className="text-ink/40">{t("phones")}</div>
              <div className="text-ink/80">8 (495) 970-45-62 / +7 (915) 202-72-57</div>
            </div>
            <div>
              <div className="text-ink/40">{t("email")}</div>
              <div className="text-ink/80">grandlesmarket@mail.ru</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-6 text-xs text-ink/50 sm:flex-row">
        <span>{t("footerCopyright")}</span>
        <a href="#" className="underline">{t("privacyPolicy")}</a>
        <div className="flex items-center gap-3">
          <span>{t("contactViaMessengers")}</span>
          <div className="flex gap-2">
            {[Send, Phone, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 hover:border-primary hover:text-primary"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, twoCol }) {
  return (
    <div>
      <h4 className="font-bold text-ink">{title}</h4>
      <div className={twoCol ? "mt-4 grid grid-cols-2 gap-x-4 gap-y-2" : "mt-4 flex flex-col gap-2"}>
        {links.map((l) => (
          <a key={l} href="#" className="text-sm text-ink/60 hover:text-primary">
            {l}
          </a>
        ))}
      </div>
    </div>
  );
}
