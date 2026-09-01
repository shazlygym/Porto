# أحمد عاطف | مصمم ومطور متاجر Shopify

صفحة بورتفوليو احترافية بصفحة واحدة (Single Page) — HTML/CSS/JS خالص في ملف واحد.

## المميزات

- تصميم داكن بهوية نبيتية مستوحاة من Shopify
- Canvas تفاعلي في الـ Hero يستجيب لحركة الماوس
- حركة كشف كلمة بكلمة للعنوان + أزرار Magnetic
- شريط Marquee متحرك للتقنيات
- عدادات إحصائيات متحركة مع IntersectionObserver
- معرض أعمال بمحاكاة متصفح + فلترة تفاعلية + صور حية للمتاجر
- Timeline عمودي لطريقة العمل يتوهج أثناء السكرول
- Custom Cursor، Loader، Scroll Progress، Scroll Reveal
- RTL كامل بخط Tajawal + Space Grotesk
- يدعم `prefers-reduced-motion` بالكامل
- Responsive بالكامل (قائمة جانبية على الموبايل)

## التشغيل محليًا

المشروع موقع ثابت — يكفي تشغيل أي خادم ثابت:

```bash
# بايثون
python3 -m http.server 8000

# أو Node.js
npx serve .
```

ثم افتح: `http://localhost:8000`

## النشر على Render

1. ارفع هذا المستودع إلى GitHub.
2. في [Render](https://render.com): **New → Static Site** واربط المستودع.
3. أو استخدم Blueprint (تلقائيًا عبر `render.yaml`): **New → Blueprint** واختر المستودع.
4. Render سيكتشف `render.yaml` أو ينشر الملفات مباشرة — لا يحتاج Build Command.

## هيكل المشروع

```
index.html      — الصفحة كاملة (HTML + CSS + JS مدمجين)
render.yaml     — Blueprint جاهز للنشر على Render
```

## البيانات الشخصية

عدّل في `index.html`:
- **الألوان**: متغيرات `:root` أعلى الـ CSS.
- **المشاريع**: مصفوفة `works` في الـ JS (روابط المتاجر وصورها).
- **التواصل**: رقم الواتساب والبريد في قسم Contact وقائمة الجوال.
