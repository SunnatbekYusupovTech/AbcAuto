# 👋 Salom, Saidazim!

Bu sening ish papkang. Bu yerda nima qilishingni oddiy qilib tushuntiramiz.

> ⭐ **MUHIM:** Senda **kredit** sahifalari va **blog** bor. Odamlar mashinani kreditga sening sahifalaring orqali oladi!

---

## 🎨 1-qadam: Dizayn rasmlariga qara

`design/` papkasini ochsang, ichida rasmlar bor. Bu rasmlar — **sahifa qanday ko'rinishi kerakligini ko'rsatadi**. Ya'ni rassom chizib bergan "namuna". Sening vazifang — kod yozib, sahifani xuddi shu rasmga o'xshatish.

| Rasm fayli | Bu nima sahifa? |
|------------|-----------------|
| `design/11_express_credit.jpg` | **Tezkor kredit** sahifasi |
| `design/11_express_credit_768.jpg` | Tezkor kreditning **telefon** ko'rinishi |
| `design/16_installment.jpg` | **Bo'lib to'lash** sahifasi |
| `design/18_taxi_credit.jpg` | **Taksi kreditga** sahifasi |
| `design/18_taxi_credit_detail.jpg` | Taksi kredit **batafsil** sahifasi |
| `design/29_blog.jpg` | **Blog** sahifasi (maqolalar ro'yxati) |
| `design/30_article.jpg` | Bitta **maqola** sahifasi |
| `design/30_article_768.jpg` | Maqolaning **telefon** ko'rinishi |
| `design/modal_express_credit.jpg` | "Tezkor kredit" **oynachasi** |
| `design/modal_installment.jpg` | "Bo'lib to'lash" **oynachasi** |
| `design/modal_calculate_credit.jpg` | "Kreditni hisoblash" **oynachasi** (kalkulyator) |

> 💡 Maslahat: `_768` degani — telefon ekrani uchun. Katta ekran va telefon ikkalasida ham chiroyli bo'lsin.

> 💡 "Oynacha" (modal) — ekran o'rtasida chiqib, ortini xiralashtiradigan kichik oyna.

---

## 💻 2-qadam: Sening fayllaring (bu yerga kod yozasan)

| Fayl | Bu nima? |
|------|----------|
| `VehicleGridCard.jsx` | Mashina kartochkasi — **katakcha** ko'rinishda (rasm, narx, nomi) |
| `VehicleListCard.jsx` | Mashina kartochkasi — **ro'yxat** ko'rinishda (yonma-yon cho'zilgan) |
| `SavedCarsGrid.jsx` | Saqlangan (sevimli) mashinalar to'plami |
| `Pagination.jsx` | Sahifalash tugmalari (1, 2, 3... keyingi sahifaga o'tish) |

**Qanday kod yozaman?**
- Faylni och, ichida JSX kod bor.
- Tailwind CSS "tayyor bo'yoqlari" bilan chiroyli qil (masalan `bg-blue-500` = ko'k fon).
- `useState` kabi React sehrlaridan foydalansang bo'ladi.
- Sen faqat **ko'rinishini chiroyli** qilasan.

---

## 🌐 3-qadam: Sahifangni brauzerda ko'r

| Sahifa | Brauzerga shuni yoz |
|--------|---------------------|
| Express Credit (tezkor kredit) | http://localhost:5173/express-credit |
| Installment (bo'lib to'lash) | http://localhost:5173/installment |
| Taxi Credit (taksi kredit) | http://localhost:5173/taxi-credit |
| Taxi Credit Detail (batafsil) | http://localhost:5173/taxi-credit/1 |
| Blog (maqolalar) | http://localhost:5173/blog |
| Article (bitta maqola) | http://localhost:5173/blog/1 |

---

## ▶️ Qanday ishga tushiraman?

1. Terminalni och va `npm run dev` deb yoz, Enter bos.
2. Brauzerda http://localhost:5173/ ni och.
3. `saidazim/` papkasidagi fayllarni o'zgartir.
4. Saqlasang (Ctrl+S), sahifa o'zi yangilanadi va o'zgarishni ko'rasan. 🎉
