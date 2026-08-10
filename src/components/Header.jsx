import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ChevronDown, Send, Phone, Calculator, Search, ShoppingCart, X } from "lucide-react";
import { useModal } from "../context/ModalContext";
import { useLanguage } from "../context/LanguageContext";

const CITIES = [
  "Апрелевка", "Бронницы", "Видное", "Волоколамск", "Воскресенск",
  "Дедовск", "Дзержинский", "Дмитров", "Домодедово", "Егорьевск",
];

const BUYER_LINKS = [
  { key: "delivery", to: "/delivery" },
  { key: "payment", to: "/payment" },
  { key: "guarantees", to: "/guarantees" },
  { key: "priceList", to: "/price-list" },
  { key: "sale", to: "/sale" },
  { key: "calculator", to: "/calculator" },
];

export default function Header() {
  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState("");
  const [buyerOpen, setBuyerOpen] = useState(false);
  const [mobileBuyerOpen, setMobileBuyerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const cityRef = useRef(null);
  const buyerRef = useRef(null);
  const searchRef = useRef(null);
  const langRef = useRef(null);
  const [langOpen, setLangOpen] = useState(false);
  const { cartCount, openModal } = useModal();
  const { t, lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function onClick(e) {
      if (cityRef.current && !cityRef.current.contains(e.target)) setCityOpen(false);
      if (buyerRef.current && !buyerRef.current.contains(e.target)) setBuyerOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Кальулятор bo'limiga o'tish: agar bosh sahifada bo'lsak scroll, aks holda avval / ga o'tib keyin scroll
  const goToCalculator = () => navigate("/calculator");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchValue.trim();
    setSearchOpen(false);
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
  };

  const handleBuyerLinkClick = (to) => {
    setBuyerOpen(false);
    setMobileBuyerOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <header className="relative z-50 bg-white">
      {/* Top bar */}
      <div className="bg-surface text-xs text-ink/80">
        <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-6 py-2.5">
          <div className="relative" ref={cityRef}>
            <button
              onClick={() => setCityOpen((o) => !o)}
              className="flex items-center gap-1.5"
            >
              {t("yourCity")}: <span className="font-semibold underline">{city || t("cityMoscow")}</span>
              <ChevronDown size={14} className={`transition ${cityOpen ? "rotate-180" : ""}`} />
            </button>
            {cityOpen && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-lg border border-gray-100 bg-white p-3 shadow-xl">
                <input
                  type="text"
                  placeholder={t("chooseCityPlaceholder")}
                  className="mb-2 w-full border-b border-gray-200 pb-2 text-sm outline-none"
                />
                <div className="max-h-48 overflow-y-auto">
                  {CITIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCity(c);
                        setCityOpen(false);
                      }}
                      className="block w-full px-1 py-1.5 text-left text-sm hover:text-primary"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="hidden text-center md:block">
            <div>{t("officeAddress")}</div>
            <div className="text-ink/50">{t("workHoursShort")}</div>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <div className="text-right">
              <div className="font-semibold">+7 (495) 970-45-62 / +7 (915) 202-72-57</div>
              <button onClick={() => openModal("callback")} className="text-ink/50 underline">
                {t("callBack")}
              </button>
            </div>
            <span className="text-ink/60">{t("contactUs")}</span>
            <div className="flex gap-2">
              {[Send, Phone].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 transition hover:border-primary hover:text-primary"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="relative mx-auto flex max-w-container items-center justify-between gap-6 px-6 py-4">
        <a href="mailto:grandlesmarket@mail.ru" className="hidden text-sm text-ink/70 lg:block">
          grandlesmarket@mail.ru
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase lg:flex">
          <Link to="/catalog" className="hover:text-primary">{t("catalog")}</Link>
          <div className="relative" ref={buyerRef}>
            <button
              onClick={() => setBuyerOpen((o) => !o)}
              className="flex items-center gap-1 text-primary"
            >
              {t("buyer")} <ChevronDown size={14} className={buyerOpen ? "rotate-180" : ""} />
            </button>
            {buyerOpen && (
              <div className="absolute left-0 top-full mt-3 w-56 rounded-lg border border-gray-100 bg-white p-2 shadow-xl normal-case">
                {BUYER_LINKS.map((l) => (
                  <button
                    key={l.key}
                    onClick={() => handleBuyerLinkClick(l.to)}
                    className="block w-full rounded px-3 py-2 text-left text-sm font-normal text-ink hover:bg-surface"
                  >
                    {t(l.key)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <Link to="/" className="shrink-0">
          <img src="/images/logo.svg" alt="GrandLesMarket.ru" className="h-14 w-auto sm:h-16" />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold uppercase lg:flex">
          <Link to="/about" className="flex items-center gap-1 hover:text-primary">
            {t("about")}
          </Link>
          <Link to="/contacts" className="hover:text-primary">{t("contacts")}</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={goToCalculator}
            className="hidden text-ink/70 hover:text-primary sm:block"
            aria-label={t("calculator")}
          >
            <Calculator size={22} />
          </button>

          <div className="relative hidden sm:block" ref={searchRef}>
            <button
              onClick={() => setSearchOpen((o) => !o)}
              className="text-ink/70 hover:text-primary"
              aria-label={t("search")}
            >
              <Search size={22} />
            </button>
            {searchOpen && (
              <form
                onSubmit={handleSearchSubmit}
                className="absolute right-0 top-full mt-3 flex w-72 items-center gap-2 rounded-lg border border-gray-100 bg-white p-2 shadow-xl"
              >
                <input
                  autoFocus
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="w-full px-2 py-1.5 text-sm outline-none"
                />
                <button type="submit" className="shrink-0 rounded-md bg-primary p-1.5 text-white">
                  <Search size={14} />
                </button>
              </form>
            )}
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="relative text-ink/70 hover:text-primary"
            aria-label={t("cart")}
          >
            <ShoppingCart size={22} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex h-9 items-center gap-1 rounded-full border border-ink/20 px-3 text-xs font-bold uppercase text-ink/70 transition hover:border-primary hover:text-primary"
              aria-label="Til / Язык / Language"
            >
              {lang.toUpperCase()}
              <ChevronDown size={12} className={langOpen ? "rotate-180" : ""} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 rounded-lg border border-gray-100 bg-white p-1.5 shadow-xl">
                <button
                  onClick={() => { setLang("ru"); setLangOpen(false); }}
                  className={`block w-full rounded px-3 py-2 text-left text-sm ${lang === "ru" ? "bg-surface font-bold text-primary" : "text-ink hover:bg-surface"}`}
                >
                  Русский
                </button>
                <button
                  onClick={() => { setLang("uz"); setLangOpen(false); }}
                  className={`block w-full rounded px-3 py-2 text-left text-sm ${lang === "uz" ? "bg-surface font-bold text-primary" : "text-ink hover:bg-surface"}`}
                >
                  O'zbekcha
                </button>
                <button
                  onClick={() => { setLang("en"); setLangOpen(false); }}
                  className={`block w-full rounded px-3 py-2 text-left text-sm ${lang === "en" ? "bg-surface font-bold text-primary" : "text-ink hover:bg-surface"}`}
                >
                  English
                </button>
              </div>
            )}
          </div>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="flex flex-col gap-1.5 lg:hidden"
            aria-label={t("home")}
          >
            <span className="h-0.5 w-6 bg-ink" />
            <span className="h-0.5 w-6 bg-ink" />
            <span className="h-0.5 w-6 bg-ink" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 text-sm font-semibold uppercase lg:hidden">
          {/* Mobil qidiruv */}
          <form onSubmit={handleSearchSubmit} className="mb-4 flex items-center gap-2 rounded-lg border border-gray-200 p-2 normal-case">
            <Search size={16} className="text-ink/40" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full text-sm outline-none"
            />
          </form>

          <Link to="/catalog" onClick={() => setMobileOpen(false)} className="block py-2">{t("catalog")}</Link>

          <button
            onClick={() => setMobileBuyerOpen((o) => !o)}
            className="flex w-full items-center justify-between py-2 text-primary"
          >
            {t("buyer")} <ChevronDown size={14} className={mobileBuyerOpen ? "rotate-180" : ""} />
          </button>
          {mobileBuyerOpen && (
            <div className="mb-2 flex flex-col gap-1 pl-3 normal-case">
              {BUYER_LINKS.map((l) => (
                <button
                  key={l.key}
                  onClick={() => handleBuyerLinkClick(l.to)}
                  className="py-1.5 text-left text-sm font-normal text-ink/70 hover:text-primary"
                >
                  {t(l.key)}
                </button>
              ))}
            </div>
          )}

          <button onClick={goToCalculator} className="block py-2 text-left">{t("calculator")}</button>
          <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-2">{t("about")}</Link>
          <Link to="/contacts" onClick={() => setMobileOpen(false)} className="block py-2">{t("contacts")}</Link>
        </div>
      )}
    </header>
  );
}
