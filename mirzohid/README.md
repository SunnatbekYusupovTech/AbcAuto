# 👋 Salom, Mirzohid!

Bu sening ish papkang. Bu yerda nima qilishingni oddiy qilib tushuntiramiz.

> ⭐ **MUHIM:** Senda **Trade-In**, **maxsus takliflar** va **sharhlar** sahifalari bor. Oynachalaring (modal) saytning ko'p joyida ishlatiladi!

---

## 🎨 1-qadam: Dizayn rasmlariga qara

`design/` papkasini ochsang, ichida rasmlar bor. Bu rasmlar — **sahifa qanday ko'rinishi kerakligini ko'rsatadi**. Ya'ni rassom chizib bergan "namuna". Sening vazifang — kod yozib, sahifani xuddi shu rasmga o'xshatish.

| Rasm fayli | Bu nima sahifa? |
|------------|-----------------|
| `design/14_trade_in.jpg` | **Trade-In** sahifasi (eski mashinani topshirib, yangisini olish) |
| `design/15_medical_workers.jpg` | **Tibbiyot xodimlari** uchun maxsus sahifa |
| `design/17_recycling.jpg` | **Utilizatsiya** sahifasi (eski mashinani topshirish) |
| `design/10_credit_installment.jpg` | **Kredit va bo'lib to'lash** sahifasi |
| `design/21_reviews.jpg` | **Sharhlar** sahifasi (mijozlar fikri) |
| `design/22_review_detail.jpg` | Bitta sharhning **batafsil** sahifasi |
| `design/24_car_selection_used.jpg` | **Ishlatilgan avtomobil tanlash** sahifasi |
| `design/modal_trade_in.jpg` | Trade-In **oynachasi** |
| `design/modal_get_offer.jpg` | "Taklif olish" **oynachasi** |
| `design/modal_fix_discount.jpg` | "Chegirmani saqlab qolish" **oynachasi** |
| `design/modal_thank_you.jpg` | "Rahmat!" **oynachasi** (odam formani to'ldirib yuborgandan keyin chiqadi) |

> 💡 "Oynacha" (modal) — ekran o'rtasida chiqib, ortini xiralashtiradigan kichik oyna.

> 💡 Maslahat: Avval rasmga yaxshilab qara. Rangini, tugmalarini, qayerda nima turishini ko'r. Keyin kod yoz.

---

## 💻 2-qadam: Sening fayllaring (bu yerga kod yozasan)

| Fayl | Bu nima? |
|------|----------|
| `ContactForm.jsx` | Bog'lanish formasi (ism, telefon, "Yuborish" tugmasi) |
| `ImageUploadZone.jsx` | Rasm yuklash joyi (mashina rasmini tashlab yuklaysan) |
| `PricingAndSubmitForm.jsx` | Narx yozish va e'lonni yuborish formasi |
| `DetailHeader.jsx` | Mashina sahifasining yuqori qismi (nomi, narxi, yulduzchalar) |
| `TechnicalSpecs.jsx` | Texnik ma'lumotlar jadvali (motor, tezlik, yoqilg'i) |

**Qanday kod yozaman?**
- Faylni och, ichida JSX kod bor.
- Tailwind CSS "tayyor bo'yoqlari" bilan chiroyli qil (masalan `bg-blue-500` = ko'k fon).
- `useState` kabi React sehrlaridan foydalansang bo'ladi.
- Sen faqat **ko'rinishini chiroyli** qilasan.

---

## 🌐 3-qadam: Sahifangni brauzerda ko'r

| Sahifa | Brauzerga shuni yoz |
|--------|---------------------|
| Trade-In | http://localhost:5173/trade-in |
| Medical Workers (tibbiyotchilar) | http://localhost:5173/medical-workers |
| Recycling (utilizatsiya) | http://localhost:5173/recycling |
| Credit Installment (kredit) | http://localhost:5173/credit-installment |
| Reviews (sharhlar) | http://localhost:5173/reviews |
| Review Detail (bitta sharh) | http://localhost:5173/reviews/1 |
| Car Selection Used (mashina tanlash) | http://localhost:5173/car-selection-used |

---

## ▶️ Qanday ishga tushiraman?

1. Terminalni och va `npm run dev` deb yoz, Enter bos.
2. Brauzerda http://localhost:5173/ ni och.
3. `mirzohid/` papkasidagi fayllarni o'zgartir.
4. Saqlasang (Ctrl+S), sahifa o'zi yangilanadi va o'zgarishni ko'rasan. 🎉
