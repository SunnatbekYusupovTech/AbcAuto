# 👋 Salom, Yusuf!

Bu sening ish papkang. Bu yerda nima qilishingni oddiy qilib tushuntiramiz.

> ⭐ **MUHIM:** Senda **kolleksiyalar**, **oilaviy avtomobil** va **birinchi avtomobil** sahifalari bor. Bular saytning eng qiziqarli tanlov sahifalari!

---

## 🎨 1-qadam: Dizayn rasmlariga qara

`design/` papkasini ochsang, ichida rasmlar bor. Bu rasmlar — **sahifa qanday ko'rinishi kerakligini ko'rsatadi**. Ya'ni rassom chizib bergan "namuna". Sening vazifang — kod yozib, sahifani xuddi shu rasmga o'xshatish.

| Rasm fayli | Bu nima sahifa? |
|------------|-----------------|
| `design/25_our_collections.jpg` | **Kolleksiyalar** sahifasi (mashinalar to'plamlari) |
| `design/26_collection_detail.jpg` | Bitta kolleksiyaning **batafsil** sahifasi |
| `design/12_family_car.jpg` | **Oilaviy avtomobil** sahifasi |
| `design/13_first_car.jpg` | **Birinchi avtomobil** sahifasi |

> 💡 Maslahat: Avval rasmga yaxshilab qara. Rangini, tugmalarini, qayerda nima turishini ko'r. Keyin kod yoz.

---

## 💻 2-qadam: Sening fayllaring (bu yerga kod yozasan)

| Fayl | Bu nima? |
|------|----------|
| `FilterSidebar.jsx` | Chap tomondagi filtr paneli (narx, rang, yil bo'yicha saralash) |
| `MyListingsTable.jsx` | "Mening e'lonlarim" jadvali (shaxsiy kabinetda) |
| `VehicleBasicInfoForm.jsx` | Mashina haqida asosiy ma'lumot formasi (marka, model, yil) |

**Qanday kod yozaman?**
- Faylni och, ichida JSX kod bor.
- Tailwind CSS "tayyor bo'yoqlari" bilan chiroyli qil (masalan `bg-blue-500` = ko'k fon).
- `useState` kabi React sehrlaridan foydalansang bo'ladi.
- Sen faqat **ko'rinishini chiroyli** qilasan.

---

## 🌐 3-qadam: Sahifangni brauzerda ko'r

| Sahifa | Brauzerga shuni yoz |
|--------|---------------------|
| Collections (kolleksiyalar) | http://localhost:5173/collections |
| Collection Detail (batafsil) | http://localhost:5173/collections/1 |
| Family Car (oilaviy avtomobil) | http://localhost:5173/family-car |
| First Car (birinchi avtomobil) | http://localhost:5173/first-car |

---

## ▶️ Qanday ishga tushiraman?

1. Terminalni och va `npm run dev` deb yoz, Enter bos.
2. Brauzerda http://localhost:5173/ ni och.
3. `yusuf/` papkasidagi fayllarni o'zgartir.
4. Saqlasang (Ctrl+S), sahifa o'zi yangilanadi va o'zgarishni ko'rasan. 🎉
