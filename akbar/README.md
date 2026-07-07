# 👋 Salom, Akbar!

Bu sening ish papkang. Bu yerda nima qilishingni oddiy qilib tushuntiramiz.

> ⭐ **MUHIM:** Sening `Navbar.jsx` ishing — saytning **eng yuqorisidagi menyu**. U **hamma sahifada** ko'rinadi! Demak seniki — eng muhim ishlardan biri. Bundan tashqari **404 xato sahifasi** ham senda.

---

## 🎨 1-qadam: Dizayn rasmlariga qara

`design/` papkasini ochsang, ichida rasmlar bor. Bu rasmlar — **sahifa qanday ko'rinishi kerakligini ko'rsatadi**. Ya'ni rassom chizib bergan "namuna". Sening vazifang — kod yozib, sahifani xuddi shu rasmga o'xshatish.

| Rasm fayli | Bu nima sahifa? |
|------------|-----------------|
| `design/01_home.jpg` | **Bosh sahifa** (saytga kirganda birinchi ko'rinadigan sahifa) |
| `design/01_home_768.jpg` | Bosh sahifaning **telefon** uchun ko'rinishi |
| `design/02_catalog.jpg` | **Katalog** (mashinalar ro'yxati) |
| `design/02_catalog_768.jpg` | Katalogning **telefon** ko'rinishi |
| `design/03_brand.jpg` | **Brendlar** sahifasi (Chevrolet, Kia va h.k.) |
| `design/03_brand_768.jpg` | Brendlarning **telefon** ko'rinishi |
| `design/04_model.jpg` | **Modellar** sahifasi |
| `design/04_model_768.jpg` | Modellarning **telefon** ko'rinishi |
| `design/27_404.jpg` | **404 xato** sahifasi (mavjud bo'lmagan sahifa ochilganda chiqadi) |
| `design/menu_catalog.jpg` | Yuqori menyudagi **Katalog** ochiladigan ro'yxat |
| `design/menu_credit_installment.jpg` | Yuqori menyudagi **Kredit** ochiladigan ro'yxat |
| `design/menu_special_offers.jpg` | Yuqori menyudagi **Maxsus takliflar** ro'yxati |
| `design/modal_hamburger_search.jpg` | Telefonda chiqadigan **uchta chiziqli menyu** va qidiruv |

> 💡 Maslahat: `_768` degani — telefon ekrani uchun. Katta ekran va telefon ikkalasida ham chiroyli bo'lsin.

> 💡 404 nima? Agar odam noto'g'ri manzil yozsa (bo'lmagan sahifani ochsa), "Bu sahifa topilmadi" degan chiroyli sahifa chiqishi kerak. Mana shuni ham sen yasaysan!

---

## 💻 2-qadam: Sening fayllaring (bu yerga kod yozasan)

| Fayl | Bu nima? |
|------|----------|
| `Navbar.jsx` | Saytning yuqori menyusi (logo, tugmalar, qidiruv) |
| `AuthModal.jsx` | Kirish/Ro'yxatdan o'tish oynachasi |
| `CompareMatrix.jsx` | Mashinalarni yonma-yon solishtirish jadvali |
| `StaticInfo.jsx` | 404 sahifadagi blok ("Sahifa topilmadi" yozuvi, rasm va "Bosh sahifaga qaytish" tugmasi) |

**Qanday kod yozaman?**
- Faylni och, ichida JSX kod bor.
- Tailwind CSS "tayyor bo'yoqlari" bilan chiroyli qil (masalan `bg-blue-500` = ko'k fon).
- `useState` kabi React sehrlaridan foydalansang bo'ladi.
- Sen faqat **ko'rinishini chiroyli** qilasan.

---

## 🌐 3-qadam: Sahifangni brauzerda ko'r

| Sahifa | Brauzerga shuni yoz |
|--------|---------------------|
| Home (bosh sahifa) | http://localhost:5173/ |
| Catalog | http://localhost:5173/catalog |
| Brand | http://localhost:5173/brand |
| Model | http://localhost:5173/model |
| 404 xato | http://localhost:5173/bunday-sahifa-yoq (istalgan noto'g'ri manzil) |

**Saytning yuqorisidan qanday topaman?**

| Sahifa | Nima bosaman |
|--------|--------------|
| Home | **ABC AUTO** logotipini bos |
| Catalog | **КАТАЛОГ АВТО** ni bos |
| Brand | **КАТАЛОГ АВТО** ustiga sichqonchani olib bor → **Бренды** ni bos |
| Model | **КАТАЛОГ АВТО** ustiga sichqonchani olib bor → **Модели** ni bos |
| 404 | Manzil qatoriga ataylab noto'g'ri so'z yoz |

---

## ▶️ Qanday ishga tushiraman?

1. Terminalni och va `npm run dev` deb yoz, Enter bos.
2. Brauzerda http://localhost:5173/ ni och.
3. `akbar/` papkasidagi fayllarni o'zgartir.
4. Saqlasang (Ctrl+S), sahifa o'zi yangilanadi va o'zgarishni ko'rasan. 🎉
