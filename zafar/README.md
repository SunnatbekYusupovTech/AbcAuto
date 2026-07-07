# 👋 Salom, Zafar!

Bu sening ish papkang. Bu yerda nima qilishingni oddiy qilib tushuntiramiz.

> ⭐ **MUHIM:** Senda **ishlatilgan mashinalar** bo'limi va **solishtirish** sahifalari bor. Saytga kirgan odam mashinani sening sahifalaring orqali tanlaydi!

---

## 🎨 1-qadam: Dizayn rasmlariga qara

`design/` papkasini ochsang, ichida rasmlar bor. Bu rasmlar — **sahifa qanday ko'rinishi kerakligini ko'rsatadi**. Ya'ni rassom chizib bergan "namuna". Sening vazifang — kod yozib, sahifani xuddi shu rasmga o'xshatish.

| Rasm fayli | Bu nima sahifa? |
|------------|-----------------|
| `design/05_trim.jpg` | **Komplektatsiya** sahifasi (mashinaning jihozlari) |
| `design/05_trim_768.jpg` | Komplektatsiyaning **telefon** ko'rinishi |
| `design/08_used_cars.jpg` | **Ishlatilgan mashinalar** ro'yxati |
| `design/08_used_cars_768.jpg` | Ishlatilgan mashinalarning **telefon** ko'rinishi |
| `design/09_used_car_detail.jpg` | Bitta ishlatilgan mashinaning **batafsil** sahifasi |
| `design/09_used_car_detail_768.jpg` | Batafsil sahifaning **telefon** ko'rinishi |
| `design/07_favorites_new.jpg` | **Sevimlilar** sahifasi — yangi mashinalar |
| `design/07_favorites_new_768.jpg` | Sevimlilarning **telefon** ko'rinishi |
| `design/07_favorites_used.jpg` | Sevimlilar — ishlatilgan mashinalar |
| `design/07_favorites_used_768.jpg` | Uning **telefon** ko'rinishi |
| `design/07_favorites_taxi.jpg` | Sevimlilar — taksi mashinalar |
| `design/28_comparison_new.jpg` | **Yangi mashinalarni solishtirish** sahifasi |
| `design/28_comparison_taxi.jpg` | **Taksi mashinalarni solishtirish** sahifasi |
| `design/modal_book_car_online.jpg` | "Mashinani onlayn band qilish" **oynachasi** |

> 💡 Maslahat: `_768` degani — telefon ekrani uchun. Katta ekran va telefon ikkalasida ham chiroyli bo'lsin.

> 💡 "Solishtirish" — ikki mashinani yonma-yon qo'yib, qaysi biri yaxshiroqligini ko'rish. "Oynacha" (modal) — ekran o'rtasida chiqib, ortini xiralashtiradigan kichik oyna.

---

## 💻 2-qadam: Sening fayllaring (bu yerga kod yozasan)

| Fayl | Bu nima? |
|------|----------|
| `HeroBanner.jsx` | Sahifaning yuqorisidagi katta chiroyli banner (rasm + yozuv) |
| `MediaGallery.jsx` | Mashina rasmlari galereyasi (rasmlarni varaqlash) |
| `BlogHome.jsx` | Bosh sahifadagi blog bloki (maqolalar ko'rinishi) |
| `SellerCard.jsx` | Sotuvchi kartochkasi (ismi, telefoni, "Bog'lanish" tugmasi) |

**Qanday kod yozaman?**
- Faylni och, ichida JSX kod bor.
- Tailwind CSS "tayyor bo'yoqlari" bilan chiroyli qil (masalan `bg-blue-500` = ko'k fon).
- `useState` kabi React sehrlaridan foydalansang bo'ladi.
- Sen faqat **ko'rinishini chiroyli** qilasan.

---

## 🌐 3-qadam: Sahifangni brauzerda ko'r

| Sahifa | Brauzerga shuni yoz |
|--------|---------------------|
| Trim (komplektatsiya) | http://localhost:5173/trim |
| Used Cars (ishlatilgan mashinalar) | http://localhost:5173/used-cars |
| Used Car Detail (batafsil) | http://localhost:5173/used-cars/1 |
| Favorites (sevimlilar) | http://localhost:5173/favorites |
| Comparison New (yangi solishtirish) | http://localhost:5173/comparison-new |
| Comparison Taxi (taksi solishtirish) | http://localhost:5173/comparison-taxi |

---

## ▶️ Qanday ishga tushiraman?

1. Terminalni och va `npm run dev` deb yoz, Enter bos.
2. Brauzerda http://localhost:5173/ ni och.
3. `zafar/` papkasidagi fayllarni o'zgartir.
4. Saqlasang (Ctrl+S), sahifa o'zi yangilanadi va o'zgarishni ko'rasan. 🎉
