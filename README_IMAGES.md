# Rasmlarni qayerga qo'yish kerak

Barcha rasmlar `public/images/` papkasiga joylanadi. Fayl nomlarini
o'zgartirmang — kod aynan shu nomlarni ishlatadi. (Hozircha barcha
joylarda Figma'dan avtomatik chiqarilgan vaqtinchalik fotolar bor —
xohlasangiz o'zingiznikiga almashtiring, xohlasangiz shu holicha qoldiring.)

## 1. Yagona rasmlar

| Fayl nomi                          | Qayerda ishlatiladi                          | Nima ko'rsatadi |
|--------------------------------------|-----------------------------------------------|-----------------|
| hero-wood.svg                       | src/components/Hero.jsx                       | Bosh sahifadagi katta rasm |
| about-warehouse.svg                 | src/components/About.jsx                      | "О компании" ombor rasmi |
| calculator-worker.svg               | src/components/Calculator.jsx                 | Kalkulyator bo'limi (bosh sahifa VA /calculator sahifasi) |
| logo.svg                            | src/components/Header.jsx                     | Header logotipi |
| favicon.svg                         | index.html                                    | Brauzer tab belgisi |

## 2. Kategoriya rasmlari — src/data/siteData.js, categories massivi

12 ta kategoriya (Доска, Брус, Брусок, Блокхаус, Вагонка, Имитация бруса,
Половая доска, Клееный пиломатериал, Фанера, Погонаж, Лиственница,
Стройматериалы) — har birining `image` maydonida `/images/gallery/wood-XX.svg`
ko'rinishida yo'l bor.

## 3. Mahsulot rasmlari — src/data/siteData.js, products va catalogProducts massivlari

Bosh sahifadagi 4 ta mahsulot + katalogdagi 16 ta mahsulot — barchasi
`/images/gallery/wood-XX.svg` fayllariga ishora qiladi (jami 22 ta noyob
foto `public/images/gallery/` papkasida).

## 4. Sahifalarga xos rasmlar — public/images/pages/

| Fayl nomi                | Qayerda ishlatiladi |
|----------------------------|----------------------|
| news-01.svg .. news-04.svg | src/data/siteData.js — newsArticles (Новости ro'yxati va bitta maqola sahifasi) |
| avatar-01.svg, avatar-02.svg, avatar-03.svg | src/data/siteData.js — reviews (sharh muallif fotolari) |
| contacts-map.svg           | src/pages/ContactsPage.jsx — xarita rasmi |
| contacts-office.svg        | src/pages/ContactsPage.jsx — ofis rasmi |
| guarantees-hero.svg        | src/pages/GuaranteesPage.jsx — sahifa yuqorisidagi katta rasm |
| gvozdi-podarok.svg (icons/)| src/pages/CatalogPage.jsx va SalePage.jsx — aksiya ikonkasi |

## 5. Barcha sahifalar ro'yxati (19 ta)

/, /catalog, /catalog/:slug, /product/:id, /about, /contacts, /cart,
/checkout, /delivery, /payment, /price-list, /news, /news/:id, /sale,
/reviews, /calculator, /guarantees

---

Eslatma: rasm hali qo'yilmagan yoki noto'g'ri bo'lsa ham sayt buzilmaydi —
shunchaki o'sha joy bo'sh/shaffof ko'rinadi. Mahsulot nomi/narxi/o'lchamini
o'zgartirish uchun src/data/siteData.js faylini oching.
