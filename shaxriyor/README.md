# 👋 Salom, Shaxriyor!

Bu sening ish papkang. Bu yerda nima qilishingni oddiy qilib tushuntiramiz.

> ⭐ **MUHIM:** Senda **kompaniya haqida**, **kontaktlar**, **sug'urta** va **texnik markaz** sahifalari bor. Odamlar kompaniyani sening sahifalaring orqali taniydi!

---

## 🎨 1-qadam: Dizayn rasmlariga qara

`design/` papkasini ochsang, ichida rasmlar bor. Bu rasmlar — **sahifa qanday ko'rinishi kerakligini ko'rsatadi**. Ya'ni rassom chizib bergan "namuna". Sening vazifang — kod yozib, sahifani xuddi shu rasmga o'xshatish.

| Rasm fayli | Bu nima sahifa? |
|------------|-----------------|
| `design/20_service_center.jpg` | **Texnik markaz** sahifasi |
| `design/23_contacts.jpg` | **Kontaktlar** sahifasi (manzil, telefon) |
| `design/24_car_selection_new.jpg` | **Yangi avtomobil tanlash** sahifasi |
| `design/19_about.jpg` | **Kompaniya haqida** sahifasi |
| `design/06_insurance.jpg` | **Sug'urta** sahifasi |
| `design/06_insurance_768.jpg` | Sug'urtaning **telefon** ko'rinishi |
| `design/31_model_credit.jpg` | **Modelga kredit** sahifasi |
| `design/modal_callback.jpg` | "Qo'ng'iroqni so'rash" **oynachasi** |
| `design/modal_how_to_find_us.jpg` | "Bizni qanday topish mumkin" **oynachasi** (xarita) |

> 💡 "Oynacha" (modal) — ekran o'rtasida chiqib, ortini xiralashtiradigan kichik oyna. `_768` degani — telefon ekrani uchun.

> 💡 Maslahat: Avval rasmga yaxshilab qara. Rangini, tugmalarini, qayerda nima turishini ko'r. Keyin kod yoz.

---

## 💻 2-qadam: Sening fayllaring (bu yerga kod yozasan)

| Fayl | Bu nima? |
|------|----------|
| `FormStepper.jsx` | Bosqichma-bosqich forma (1-qadam, 2-qadam, 3-qadam ko'rsatkichi) |
| `RecommendedCarousel.jsx` | "Sizga yoqishi mumkin" — mashinalar aylanma lentasi (karusel) |
| `DashboardSidebar.jsx` | Shaxsiy kabinetning chap menyusi |
| `ArticleCard.jsx` | Maqola kartochkasi (rasm, sarlavha, sana) |

**Qanday kod yozaman?**
- Faylni och, ichida JSX kod bor.
- Tailwind CSS "tayyor bo'yoqlari" bilan chiroyli qil (masalan `bg-blue-500` = ko'k fon).
- `useState` kabi React sehrlaridan foydalansang bo'ladi.
- Sen faqat **ko'rinishini chiroyli** qilasan.

---

## 🌐 3-qadam: Sahifangni brauzerda ko'r

| Sahifa | Brauzerga shuni yoz |
|--------|---------------------|
| Service Center (texnik markaz) | http://localhost:5173/service-center |
| Contacts (kontaktlar) | http://localhost:5173/contacts |
| Car Selection New (mashina tanlash) | http://localhost:5173/car-selection-new |
| About (kompaniya haqida) | http://localhost:5173/about |
| Insurance (sug'urta) | http://localhost:5173/insurance |
| Model Credit (modelga kredit) | http://localhost:5173/model-credit |

---

## ▶️ Qanday ishga tushiraman?

1. Terminalni och va `npm run dev` deb yoz, Enter bos.
2. Brauzerda http://localhost:5173/ ni och.
3. `shaxriyor/` papkasidagi fayllarni o'zgartir.
4. Saqlasang (Ctrl+S), sahifa o'zi yangilanadi va o'zgarishni ko'rasan. 🎉
