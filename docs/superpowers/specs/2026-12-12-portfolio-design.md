# Frontend dasturchi portfoliosi: dizayn hujjati

Sana: 2026-12-12
Holat: tasdiqlash kutilmoqda

## 1. Maqsad va nega kerak

Sayt egasi (frontend dasturchi) uchun **ishga kirishga yordam beradigan** shaxsiy portfolio.
Uni **HR mutaxassislari va kompaniyalar (texnik rahbarlar)** ko'radi.

HR bitta portfolioga odatda 30–60 soniya ajratadi. Shu vaqt ichida u quyidagilarni bilib olishi kerak:
kimligingiz, nima qila olishingiz (loyihalar), qaysi texnologiyalarni bilishingiz,
CV qayerdan olinadi va siz bilan qanday bog'lansa bo'ladi.
Muvaffaqiyat mezoni: ko'rgan odam "suhbatga chaqiramiz" degan qarorga keladi
va CV yuklab oladi yoki aloqaga chiqadi.

Saytning o'zi ham frontend mahoratining namunasi: dizayni, animatsiyalari, tezligi va GitHub'dagi
kodi orqali baholanadi.

## 2. Maqsadlar, maqsad emas, anti-maqsadlar

**Maqsadlar**
- Birinchi ekrandayoq ism, kasb, "Yangi ishga tayyorman" belgisi, **CV yuklab olish** va **Bog'lanish** tugmalari ko'rinadi.
- Loyihalar saytning markazida turadi.
- 3 til: o'zbek, rus, ingliz.
- Telefonda mukammal ishlaydi, chunki HR linkni ko'pincha telefonda ochadi.
- Zamonaviy "qorong'i minimal" ko'rinish va yengil animatsiyalar.
- Kontentni (loyihalar, tajriba, ko'nikmalar) kodga tegmasdan, bitta ma'lumot faylini tahrirlab o'zgartirish mumkin.

**Maqsad emas (bu bosqichda qilinmaydi)**
- Blog, admin panel yoki CMS.
- Server tomoni, ma'lumotlar bazasi, aloqa formasi.
- Vercel'ga haqiqiy joylash. U egasining akkaunti bilan qilinadi. Sayt joylashga tayyor holda topshiriladi.
- Egasining real kontentini o'ylab topish. Real ma'lumotlar kelguncha aniq belgilangan namuna (placeholder) kontent turadi.

**Anti-maqsadlar (texnik jihatdan ishlasa ham, bular muvaffaqiyatsizlik hisoblanadi)**
- Sayt sekin ochiladi (ayniqsa telefonda) yoki animatsiyalar o'qishga xalaqit beradi.
- HR CV tugmasini yoki aloqa ma'lumotlarini bir necha soniyada topa olmaydi.
- Mobil ko'rinish buzilgan yoki matn kontrasti past.
- Til almashtirganda ba'zi matnlar tarjimasiz qoladi.

## 3. Cheklovlar

- **Tillar:** `uz`, `ru`, `en`. Har bir tilning o'z manzili bor: `/uz`, `/ru`, `/en`.
  - Birinchi kirganda til brauzer yuboradigan tillar ro'yxatiga (`Accept-Language`) qarab tanlanadi.
    Ro'yxat tartibi bo'yicha `uz`, `ru` yoki `en` ga mos kelgan birinchi til olinadi. Hech biri mos kelmasa, `uz` ochiladi.
    Misollar: `de-DE, de;q=0.9, en;q=0.8` → `en`; `ru-RU` → `ru`; `tr` → `uz`.
    *(Mening qarorim. Sabab: brauzerida inglizcha ikkinchi til bo'lgan xorijiy HR o'zbekcha emas, inglizcha versiyani ko'rishi kerak.
    Bu next-intl'ning standart xatti-harakati, shuning uchun alohida kod yozish shart emas.)*
  - Foydalanuvchi tanlagan til eslab qolinadi (cookie).
  - Ildiz manzil `/` tegishli tilga yo'naltiriladi.
- **Shrift** lotin, kirill va o'zbekcha `ʻ` (U+02BB) harfini qo'llab-quvvatlashi kerak.
- **Rejim:** asosiy rejim qorong'i, yorug' rejimga o'tish tugmasi bor, tanlov eslab qolinadi. Sahifa yuklanganda rang "miltillamasligi" kerak.
- **Kirish imkoniyati:** semantik HTML, klaviatura bilan to'liq boshqaruv, ko'rinadigan fokus, ikkala rejimda WCAG AA kontrast. `prefers-reduced-motion` yoqilganda animatsiyalar o'chadi.
- **Tezlik:** telefonda Lighthouse Performance, Accessibility, Best Practices va SEO ko'rsatkichlari ≥ 95 bo'lishi maqsad qilinadi.
- **Muhit:** Windows, Node 26, npm 12. pnpm o'rnatilmagan.

## 4. Yondashuvlar

| | Yondashuv | Afzalligi | Kamchiligi |
|---|---|---|---|
| **1** ✅ | **Next.js + TypeScript + Tailwind CSS + Motion + next-intl** | Vakansiyalarda eng ko'p so'raladigan stack, kodning o'zi ham namuna bo'ladi. Statik sahifalar tez ochiladi, har bir til uchun alohida manzil va link preview bor, SEO yaxshi | Oddiy sayt uchun biroz og'irroq |
| 2 | Astro + Tailwind + React "orolchalar" | Eng tez, deyarli JS'siz, tillar uchun tayyor yechim | Vakansiyalarda kam uchraydi, React mahoratini kamroq ko'rsatadi |
| 3 | Vite + React SPA + react-i18next | Sozlash eng oddiy | Link preview uchala tilda bir xil, SEO zaif, til manzillari qo'shimcha ish talab qiladi |

**Tanlangan: 1.** Egasi texnologiya tanlashni menga topshirdi. Tavsiya qilingan variantni ko'rgach, "1-variant, davom eting" deb tasdiqladi.
Asosiy sabab: portfolio ishga kirish uchun, uni texnik rahbarlar ham ko'radi, shuning uchun stack bozorda eng ko'p
so'raladigani bo'lishi kerak. Statik generatsiya tezlikni ham saqlab qoladi.

## 5. Egasi bilan kelishilgan qarorlar

- **Auditoriya va maqsad:** ishga kirish, HR va kompaniyalar.
- **Loyihalar:** egasida loyihalar bor va ular saytning markazida turadi.
- **Tillar:** o'zbek, rus, ingliz.
- **Vizual uslub:** "A. Qorong'i minimal" (maket: `.superpowers/brainstorm/*/content/visual-style.html`):
  - fon: deyarli qora (`#09090d` atrofida), ustida nozik to'r naqshi (32px katak, juda xira oq chiziqlar);
  - binafsha-ko'k radial yorug'lik dog'i;
  - urg'u: gradient `#7c5cff → #3aa8ff`, sarlavhadagi ajratilgan so'zda `#8b6cff → #4ad6ff`;
  - logo `<ism />` va texnologiya chiplari monospace shriftda;
  - "● Yangi ishga tayyorman" belgisi yashil, yonib turgan nuqta bilan;
  - asosiy tugma gradientli, ikkinchi darajali tugma chegarali (outline).
  - **Kontrast:** maketdagi yorqin gradient ustidagi oq matn WCAG AA talabiga javob bermaydi
    (`#3aa8ff` da kontrast ≈2.5:1, kerakli daraja esa 4.5:1).
    Shuning uchun yorqin gradient faqat sarlavhadagi gradient matn va yorug'lik dog'i uchun ishlatiladi.
    Asosiy tugma foni esa xuddi shu rangdagi to'qroq gradient bo'ladi: `#6c47ff → #1f6fd6`.
    Unda oq matn kontrasti ≥4.8:1 ni tashkil qiladi. Ko'rinishi deyarli o'zgarmaydi, ko'k uchi biroz to'qroq chiqadi xolos.
    *(Mening qarorim.)*
- **Stack:** 1-yondashuv, ya'ni Next.js (App Router), TypeScript, Tailwind CSS, Motion, next-intl.
  Hammasi o'rnatish paytidagi eng so'nggi barqaror versiyalarda. Joylash uchun Vercel mo'ljallangan.

## 6. Sahifa tuzilishi

Bitta sahifa (har bir tilda), bo'limlar quyidagi tartibda:

1. **Header** (yopishqoq, scroll qilinganda shaffof fon xiralashadi): logo, bo'limlarga havolalar
   (Loyihalar, Tajriba, Ko'nikmalar, Aloqa), `UZ · RU · EN` almashtirgich, rejim tugmasi.
   Telefonda havolalar menyu tugmasi ortiga yashiriladi.
2. **Hero:** ishga tayyorlik belgisi, "Salom, men {Ism} — **Frontend dasturchiman**", 1–2 qatorlik tanishtiruv,
   `CV yuklab olish` va `Bog'lanish` tugmalari, asosiy texnologiyalar chiplari.
3. **Loyihalar:** kartochkalar. 1–2 ta "asosiy" (featured) loyiha katta, qolganlari kichikroq to'rda turadi.
   Har bir kartochkada rasm, nom, qisqa tavsif, texnologiyalar, Live va GitHub tugmalari bor.
   Live yoki GitHub bo'lmasa, tegishli tugma ko'rsatilmaydi.
4. **Tajriba:** vaqt chizig'i (lavozim, kompaniya, sana oralig'i, 2–4 ta yutuq).
   Ma'lumot bo'sh bo'lsa, bo'lim ham, unga olib boradigan menyu havolasi ham ko'rsatilmaydi.
5. **Ko'nikmalar:** guruhlarga bo'lingan (masalan, Asosiy, Stil, Vositalar), chiplar ko'rinishida.
6. **Aloqa:** qisqa chaqiruv matni va linklar: email (nusxa olish tugmasi bilan), Telegram, LinkedIn, GitHub. CV tugmasi takrorlanadi.
7. **Footer:** © yil, ism, ijtimoiy tarmoq ikonkalari.

### Animatsiyalar

- Hero'da yorug'lik dog'i sichqoncha ortidan sekin ergashadi. Bu faqat kompyuterda, ya'ni `pointer: fine` qurilmalarda ishlaydi.
- Bo'limlar va kartochkalar scroll paytida yumshoq paydo bo'ladi (pastdan siljib, shaffofdan ko'rinib).
- Loyiha kartochkasiga sichqoncha olib borilganda chegara yorishadi va rasm biroz kattalashadi.
- `prefers-reduced-motion` yoqilgan bo'lsa, hammasi statik ko'rinadi.

## 7. Kontent va ma'lumotlar

- **Interfeys matnlari** (tugmalar, sarlavhalar va hokazo) `messages/{uz,ru,en}.json` fayllarida turadi.
  Tiplar tekshiriladi, ya'ni bitta tilda kalit yetishmasa, build xato beradi.
- **Shaxsiy kontent** `src/content/` ichidagi TypeScript fayllarida, typed ma'lumot sifatida saqlanadi:
  profil, loyihalar, tajriba, ko'nikmalar, aloqa linklari.
  - Tarjima qilinadigan maydonlar `{ uz, ru, en }` ko'rinishida yoziladi.
  - Yangi loyiha qo'shish uchun massivga bitta yozuv va rasm qo'shiladi, xolos.
- **Namuna kontent:** 4 ta loyiha (2 tasi featured), 2 ta tajriba yozuvi, ko'nikmalar,
  "Ism Familiya" va `example.com` linklari. Namuna ekani ko'rinib turishi va keyin osongina almashtirilishi kerak.
- **CV:** har bir til uchun alohida fayl qo'yish mumkin: `public/cv/cv-uz.pdf`, `cv-ru.pdf`, `cv-en.pdf`.
  Qaysi fayl ishlatilishi kontentda sozlanadi. Bitta faylni hamma tilga berish ham mumkin.
  Hozircha har bir til uchun bitta sahifali namuna PDF qo'yiladi.

## 8. SEO va ulashish

- Har bir til uchun alohida `title` va `description`, `hreflang` muqobillari, `canonical`.
- Har bir til uchun Open Graph rasm (Next'ning OG rasm generatsiyasi orqali) va Twitter card.
- `sitemap.xml` va `robots.txt`. Sayt domeni bitta sozlamada turadi.
- `<html lang>` tanlangan tilga mos bo'ladi.

## 9. Quruvchi hal qiladigan masalalar

- Papka tuzilishi, komponentlarga bo'lish, nomlash.
- next-intl'ni o'rnatilgan Next versiyasiga mos rasmiy usulda ulash (middleware/proxy, routing).
- Rejim boshqaruvi (`next-themes` yoki o'zining yechimi), ikonkalar kutubxonasi.
- Aniq shriftlar (Inter + JetBrains Mono yoki 3-bo'limdagi cheklovga mos boshqa juftlik).
  Yorug' rejim ranglari (qorong'i palitradan kelib chiqib).
- Testlar: unit testlar (masalan, til aniqlash, kontent yordamchilari) va brauzerda smoke test
  (sahifa 3 tilda ochiladi, til va rejim almashadi, CV linki to'g'ri). Lint, typecheck va build toza o'tishi shart.
- README: ishga tushirish, kontentni tahrirlash, CV va rasmlarni almashtirish, Vercel'ga joylash.

## 10. Git va topshirish (egasi qarori)

- Loyiha papkasida git repozitoriy ochiladi va har bir bosqichdan keyin alohida, tushunarli commit qilinadi.
  Texnik rahbarlar commit tarixini ham ko'rishi mumkin, shuning uchun xabarlar toza va izchil bo'lishi kerak
  (Conventional Commits uslubida, ingliz tilida). *(Uslub mening qarorim.)*
- Commit xabarlarida **`Co-Authored-By` yoki boshqa AI muallifligi qatori bo'lmaydi.**
- GitHub'ga push qilinmaydi, buni egasi o'zi qiladi.
- GitHub Actions CI qo'shiladi: push va pull request paytida lint, typecheck, test va build ishga tushadi.
- `.superpowers/` (maketlar) `.gitignore`ga kiritiladi.
