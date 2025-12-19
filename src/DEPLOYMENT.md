# دليل النشر - POS Next UI

## 📋 قبل النشر

تأكد من:
- ✅ جميع الاختبارات تمر
- ✅ لا أخطاء في الكود
- ✅ البناء يعمل بنجاح
- ✅ تم اختبار الواجهة على أجهزة مختلفة

## 🏗️ البناء للإنتاج

### الخطوة 1: تثبيت التبعيات

```bash
cd /home/eslam/frappe-bench/apps/pos_next/src
npm install --production
```

### الخطوة 2: البناء

```bash
npm run build
```

**النتيجة**: ملفات مبنية في `../pos_next/public/pos-react/`

### الخطوة 3: التحقق من البناء

```bash
ls -la ../pos_next/public/pos-react/
```

يجب أن تشاهد:
- `index.html`
- `assets/` (مجلد يحتوي على JS/CSS)

## 🚀 النشر على Frappe

### الخيار 1: نشر محلي (Development)

```bash
# من مجلد frappe-bench
cd /home/eslam/frappe-bench
bench build --app pos_next
```

### الخيار 2: نشر على الإنتاج

```bash
# 1. بناء الواجهة
cd apps/pos_next/src
npm run build

# 2. رفع التطبيق
cd /home/eslam/frappe-bench
bench migrate
bench build --app pos_next

# 3. إعادة تشغيل الخدمات
sudo supervisorctl restart all
```

### الخيار 3: نشر على خادم بعيد

```bash
# 1. بناء محلياً
npm run build

# 2. نقل الملفات
rsync -avz apps/pos_next/pos_next/public/pos-react/ user@server:/path/to/frappe-bench/apps/pos_next/pos_next/public/pos-react/

# 3. على الخادم
ssh user@server
cd /path/to/frappe-bench
bench migrate
bench build --app pos_next
sudo supervisorctl restart all
```

## 🔧 التكوين

### إضافة الواجهة الجديدة إلى Frappe

أنشئ ملف `pos_react.html` في `pos_next/www/`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POS Next</title>
</head>
<body>
    <div id="root"></div>
    <script type="module" src="/assets/pos_next/pos-react/assets/index.js"></script>
</body>
</html>
```

### إضافة Route في Frappe

في `pos_next/hooks.py`:

```python
web_include_js = [
    "pos-react/assets/index.js"
]

web_include_css = [
    "pos-react/assets/index.css"
]

website_route_rules = [
    {"from_route": "/pos-react", "to_route": "pos_react.html"},
]
```

## 🌐 النشر على CDN (اختياري)

للأداء الأفضل، يمكن رفع الملفات الثابتة على CDN:

```bash
# 1. رفع على S3/CloudFront
aws s3 sync ../pos_next/public/pos-react/ s3://your-bucket/pos-react/

# 2. تحديث التكوين
# غيّر base URL في vite.config.js
export default defineConfig({
  base: 'https://cdn.example.com/pos-react/',
  // ...
})
```

## 🔍 التحقق من النشر

### 1. افتح المتصفح

```
https://your-site.com/pos-react
```

### 2. تحقق من Console

افتح Developer Tools ولا يجب أن ترى أخطاء.

### 3. اختبر الوظائف

- ✅ تحميل المنتجات
- ✅ إضافة للسلة
- ✅ عملية دفع كاملة
- ✅ التبديل بين RTL/LTR
- ✅ Dark/Light mode

## 🐛 حل مشاكل النشر

### المشكلة: الملفات لا تظهر

**الحل**:
```bash
bench clear-cache
bench build --app pos_next
```

### المشكلة: CSS لا يعمل

**الحل**: تأكد من أن Tailwind تم البناء:
```bash
cd src
npm run build
```

### المشكلة: 404 على الـ routes

**الحل**: تأكد من تسجيل الـ route في hooks.py وتشغيل:
```bash
bench migrate
```

### المشكلة: بطء التحميل

**الحل**: فعّل الضغط:
```nginx
# في nginx.conf
gzip on;
gzip_types text/css application/javascript application/json;
```

## 📊 مراقبة الأداء

### استخدام Lighthouse

```bash
npm install -g lighthouse
lighthouse https://your-site.com/pos-react
```

**الأهداف**:
- Performance: >90
- Accessibility: >95
- Best Practices: >90
- SEO: >90

### استخدام Web Vitals

أضف في `index.html`:

```html
<script>
  // Report Web Vitals
  import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';
  
  function sendToAnalytics(metric) {
    console.log(metric);
  }
  
  getCLS(sendToAnalytics);
  getFID(sendToAnalytics);
  getFCP(sendToAnalytics);
  getLCP(sendToAnalytics);
  getTTFB(sendToAnalytics);
</script>
```

## 🔄 التحديثات المستقبلية

عند إصدار تحديث:

```bash
# 1. تحديث الإصدار في package.json
npm version patch  # أو minor أو major

# 2. بناء
npm run build

# 3. نشر
bench build --app pos_next
sudo supervisorctl restart all

# 4. تنظيف الكاش
bench clear-cache
```

## 🔐 الأمان

### قبل النشر للإنتاج

1. **احذف console.log**:
```bash
# ابحث عن جميع console.log
grep -r "console.log" ui/
```

2. **فعّل CSP Headers**:
```nginx
add_header Content-Security-Policy "default-src 'self'";
```

3. **تحقق من التبعيات**:
```bash
npm audit
npm audit fix
```

4. **صغّر الملفات**:
تلقائياً في `npm run build`

## 📞 الدعم

إذا واجهت مشاكل:
1. راجع الـ logs: `tail -f sites/*/logs/web.log`
2. افتح issue على GitHub
3. راسل فريق الدعم

---

**آخر تحديث**: 2025-12-04  
**الإصدار**: 1.0.0

