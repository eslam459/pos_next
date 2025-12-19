# دليل الإعداد السريع - POS Next UI

## 📋 المتطلبات الأساسية

قبل البدء، تأكد من تثبيت:
- **Node.js** v18 أو أحدث
- **npm** v9 أو أحدث (أو yarn)

تحقق من الإصدارات:
```bash
node --version
npm --version
```

## 🚀 الإعداد السريع (5 دقائق)

### الخطوة 1: تثبيت الحزم

```bash
cd /home/eslam/frappe-bench/apps/pos_next/src
npm install
```

**⏱️ المدة المتوقعة**: 2-3 دقائق

### الخطوة 2: تشغيل وضع التطوير

```bash
npm run dev
```

**✅ النتيجة**: سيعمل التطبيق على `http://localhost:5174`

افتح المتصفح وانتقل إلى العنوان أعلاه لرؤية الواجهة.

### الخطوة 3: البناء للإنتاج

```bash
npm run build
```

**✅ النتيجة**: الملفات المبنية في `../pos_next/public/pos-react/`

## 🧪 تشغيل الاختبارات

```bash
npm test
```

للمراقبة المستمرة أثناء التطوير:
```bash
npm run test:watch
```

## 🎨 التخصيص السريع

### تغيير اللون الأساسي

عدّل `ui/theme.css`:

```css
:root {
  --color-primary-600: 37 99 235;  /* اللون الأزرق الافتراضي */
  /* غيّره إلى أخضر: */
  --color-primary-600: 16 185 129;
}
```

### تغيير حجم الخط

عدّل `ui/theme.css`:

```css
html {
  font-size: 18px;  /* بدلاً من 16px */
}
```

### تغيير عدد أعمدة المنتجات

عدّل `ui/Catalog.jsx`:

```jsx
// ابحث عن هذا السطر:
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">

// غيّره إلى:
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
```

## 🔧 حل المشاكل الشائعة

### المشكلة: `npm install` فشل

**الحل**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: المنفذ 5174 مستخدم

**الحل**: غيّر المنفذ في `vite.config.js`:
```js
server: {
  port: 5175,  // غيّر الرقم
}
```

### المشكلة: Tailwind CSS لا يعمل

**الحل**: تأكد من تشغيل `npm run dev` وليس ملفات HTML مباشرة.

### المشكلة: الخطوط العربية لا تظهر

**الحل**: تأكد من إضافة خط عربي في `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
```

## 📚 الخطوات التالية

بعد الإعداد الناجح:

1. **📖 اقرأ**: `README-UI.md` للوثائق الكاملة
2. **🎯 جرّب**: فتح التطبيق وإضافة منتجات للسلة
3. **🔄 كامل**: ربط API الحقيقي (راجع قسم "التكامل مع API" في README)
4. **🎨 خصص**: غيّر الألوان والمقاسات حسب احتياجك
5. **📱 اختبر**: جرّب على أجهزة مختلفة (موبايل، تابلت، ديسكتوب)

## ⚡ نصائح سريعة

- **F2** للبحث
- **زر التيمة** في الـ Header للتبديل بين Light/Dark
- **زر اللغة** في الـ Header للتبديل بين RTL/LTR
- **سحب عنصر في السلة** لحذفه
- **نقرة طويلة على منتج** لفتح خياراته

## 📞 تحتاج مساعدة؟

- راجع `README-UI.md` للتفاصيل الكاملة
- افتح issue على GitHub
- راجع الكود في `ui/` للأمثلة

---

**استمتع بالتطوير! 🚀**

