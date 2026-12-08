# موقع إيجل بايك (Eagle Bike)

موقع عرض ثابت بالعربية (اتجاه RTL) لمعرض **إيجل بايك** — موتوسيكلات، سكوترات، ومركبات كهربائية في أبو حمص، البحيرة. بدون خطوة بناء (build): HTML + CSS + JavaScript.

## المعاينة محلياً

```bash
cd /path/to/repo
python3 -m http.server 8080
```

ثم افتح المتصفح على: `http://localhost:8080`

أو استخدم أي امتداد «Live Server» في المحرر.

## تعديل المنتجات

كل البيانات في ملف واحد: **`js/data.js`**

1. **إضافة منتج:** انسخ كائنًا داخل `products` واملأ الحقول:
   - `id`: معرّف فريد بالإنجليزية
   - `nameAr`: اسم الموديل بالعربية أو كما هو على فيسبوك
   - `category`: أحد `motorcycles` | `scooters` | `electric` | `tricycle`
   - `image`: اسم الملف **بدون** امتداد (يوجد `.webp` و `.jpg` في `assets/images/`)
   - `facebookPost`: رابط المنشور الكامل
   - `price` و `specs`: اتركهما `null` حتى تتوفر بيانات رسمية، أو أضفهما لاحقاً ووسّع القالب في `js/main.js` إن أردت عرضهما

2. **الفئات:** تظهر تلقائياً من `categories` — لا حاجة لتعديل HTML.

3. **الريلز والعرض:** عدّل `reels` و `brand.offer` في نفس الملف.

4. **أرقام الهواتف:** `phones.sales` و `phones.spareParts` و `phones.whatsappPrimary` (بصيغة دولية بدون +، مثل `201127010000`).

## إضافة صور جديدة

1. ضع الصور الأصلية في مجلد مؤقت.
2. شغّل سكربت المعالجة (قص واجهة فيسبوك وضغط):

```bash
python3 scripts/process_images.py
```

عدّل مسارات `SRC`/`DST` داخل السكربت إن لزم. أضف اسم الصورة في `data.js` كما هو بعد التحويل (أحرف صغيرة).

## شات بوت لاحقاً

في `index.html` ابحث عن التعليق:

`CHATBOT_WIDGET_INJECTION_POINT`

الصق سكربت مزوّد الدردشة هناك. زر الواتساب العائم `#fab-wa` يعمل الآن؛ يمكن إخفاؤه بـ CSS عند تفعيل البوت.

## النشر

### GitHub Pages

1. ارفع المستودع إلى GitHub.
2. من **Settings → Pages** اختر المصدر **Deploy from a branch**، الفرع `main`، والمجلد **`/ (root)`** (بدون خطوة build).
3. عند استخدام موقع المستخدم مع نطاق مخصص، يظهر المشروع تحت مسار المستودع، مثل: `https://mo3ta.top/eaglebike-website/`. لا تُضاف ملف `CNAME` داخل هذا المستودع.

### Cloudflare Pages

1. **Workers & Pages → Create → Connect Git** واختر المستودع.
2. إعدادات البناء: **بدون** أمر build، مجلد الإخراج `/` (جذر المشروع).
3. احفظ وانشر.

### Vercel

1. استيراد المشروع من Git.
2. Framework Preset: **Other** — بدون أمر build، Output Directory: `.`

---

© إيجل بايك — للتواصل: [facebook.com/eaglebike0](https://www.facebook.com/eaglebike0)