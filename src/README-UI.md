# POS Next - Modern UI Documentation

## نظرة عامة

واجهة POS Next هي واجهة حديثة مبنية بـ **React** و **Tailwind CSS** مصممة خصيصاً للشاشات التي تعمل باللمس (Touch Screens) مع دعم كامل لاتجاه RTL (العربية) واتجاه LTR.

## المميزات الرئيسية

### ✨ مناسبة للمس (Touch-Friendly)
- جميع الأزرار بحجم **≥48×48px** (المعيار الموصى به من Google)
- الأزرار الرئيسية بحجم **56×56px** لسهولة الوصول
- مسافات آمنة بين العناصر (8-12px) لتقليل الأخطاء
- لوحة أرقام كبيرة مناسبة للاستخدام بالأصابع

### 🌍 دعم RTL/LTR كامل
- اتجاه RTL افتراضي للعربية
- إمكانية التبديل إلى LTR للإنجليزية
- جميع الأيقونات والحركات تتكيف تلقائياً

### 🎨 تصميم حديث
- Dark Mode / Light Mode
- CSS Variables لسهولة التخصيص
- تباين نصوص ≥4.5:1 (معيار WCAG AA)
- ألوان حالة موحدة

### 📱 Responsive Design
- شبكة منتجات متجاوبة:
  - **≥1440px**: 6 أعمدة
  - **≥1280px**: 5 أعمدة  
  - **≥1024px**: 4 أعمدة
  - **≥768px**: 3 أعمدة
  - **<768px**: 2 عمود

### ⌨️ اختصارات لوحة المفاتيح
- **F2**: التركيز على البحث
- **+/-**: زيادة/إنقاص الكمية
- **Delete**: حذف عنصر من السلة
- **Escape**: إغلاق الحوارات

## البنية الأساسية

```
src/
├── ui/
│   ├── components/          # المكونات المشتركة
│   │   ├── Header.jsx
│   │   ├── StatusBadges.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserMenu.jsx
│   │   ├── CategoryChips.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartList.jsx
│   │   ├── CartItem.jsx
│   │   ├── TotalsPanel.jsx
│   │   ├── PaymentDialog.jsx
│   │   └── Dialog.jsx
│   ├── hooks/               # Custom Hooks
│   │   ├── useDebounce.js
│   │   ├── useLocalStorage.js
│   │   └── useKeyboardShortcuts.js
│   ├── utils/               # الدوال المساعدة
│   │   └── formatters.js
│   ├── __tests__/           # الاختبارات
│   ├── App.jsx              # التطبيق الرئيسي
│   ├── AppShell.jsx         # الهيكل الأساسي
│   ├── Catalog.jsx          # كتالوج المنتجات
│   ├── Cart.jsx             # السلة
│   ├── CheckoutBar.jsx      # شريط الدفع
│   ├── Keypad.jsx           # لوحة الأرقام
│   ├── theme.css            # ملف الثيمات
│   └── main.jsx             # نقطة الدخول
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── jest.config.js
```

## التثبيت والتشغيل

### المتطلبات
- Node.js ≥ 18
- npm أو yarn

### التثبيت

```bash
cd /home/eslam/frappe-bench/apps/pos_next/src
npm install
# أو
yarn install
```

### التشغيل في وضع التطوير

```bash
npm run dev
# سيعمل التطبيق على http://localhost:5174
```

### البناء للإنتاج

```bash
npm run build
# الملفات المبنية ستكون في: ../pos_next/public/pos-react/
```

### تشغيل الاختبارات

```bash
npm test
# أو للمراقبة المستمرة
npm run test:watch
```

## التخصيص

### 1. تغيير الألوان

عدّل الـ CSS Variables في `theme.css`:

```css
:root {
  /* Primary Colors */
  --color-primary-500: 59 130 246;  /* Blue */
  --color-primary-600: 37 99 235;
  
  /* يمكنك تغييرها لأي لون آخر */
  --color-primary-500: 16 185 129;  /* Green */
}
```

### 2. تغيير عدد الأعمدة في شبكة المنتجات

عدّل في `Catalog.jsx`:

```jsx
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
```

أمثلة:
- **شاشة كبيرة (4K)**: `2xl:grid-cols-8`
- **تابلت صغير**: `md:grid-cols-2`
- **موبايل**: `grid-cols-1`

### 3. تغيير حجم الأزرار

في `tailwind.config.js`، يمكنك تعديل:

```js
extend: {
  spacing: {
    'touch-min': '48px',    // الحد الأدنى
    'touch-ideal': '56px',  // المثالي
  },
}
```

### 4. تغيير حجم الخط الأساسي

في `theme.css`:

```css
html {
  font-size: 16px;  /* غيّرها إلى 14px أو 18px حسب الحاجة */
}
```

## التبديل بين RTL و LTR

### تلقائياً في الواجهة
يوجد زر في الـ Header يسمح بالتبديل بين العربية والإنجليزية.

### برمجياً

```javascript
// RTL (العربية)
document.documentElement.setAttribute('dir', 'rtl')
document.documentElement.setAttribute('lang', 'ar')

// LTR (الإنجليزية)
document.documentElement.setAttribute('dir', 'ltr')
document.documentElement.setAttribute('lang', 'en')
```

## التبديل بين Light و Dark Mode

### تلقائياً في الواجهة
يوجد زر في الـ Header للتبديل بين الوضعين.

### برمجياً

```javascript
// Dark Mode
document.documentElement.setAttribute('data-theme', 'dark')

// Light Mode
document.documentElement.setAttribute('data-theme', 'light')
```

## المكونات الرئيسية

### AppShell
الهيكل الأساسي للتطبيق. يحتوي على:
- Header (الشريط العلوي)
- Content (المحتوى الرئيسي - Catalog + Cart)
- CheckoutBar (الشريط السفلي)

### Catalog
شبكة المنتجات مع الفلاتر والبحث.

### Cart
السلة مع قائمة العناصر، التحكم بالكميات، والإجماليات.

### CheckoutBar
شريط الدفع الثابت بالأسفل مع طرق الدفع السريعة.

### Keypad
لوحة أرقام كبيرة مناسبة للمس لإدخال المبالغ والكميات.

## الاختصارات والإيماءات

### لوحة المفاتيح
- **F2**: فتح البحث
- **+**: زيادة الكمية للعنصر المحدد
- **-**: إنقاص الكمية
- **Delete**: حذف عنصر
- **Escape**: إغلاق المودال/الحوار

### إيماءات اللمس
- **نقرة عادية على المنتج**: إضافة للسلة
- **نقرة طويلة على المنتج** (500ms): فتح خيارات المنتج
- **سحب عنصر في السلة لليسار**: حذف العنصر

## الأداء

### تحسينات مطبقة
- **Debounced Search**: تأخير 150ms لتقليل عمليات البحث
- **Lazy Loading**: تحميل صور المنتجات عند الحاجة
- **Memoization**: استخدام `useMemo` للحسابات المكلفة
- **Virtual Scrolling**: (يمكن إضافته للقوائم الطويلة)

### توصيات
- استخدم صور المنتجات بحجم معقول (max 500KB)
- فعّل Service Worker للعمل Offline
- استخدم CDN لتوزيع الملفات الثابتة

## التكامل مع API

حالياً، التطبيق يستخدم بيانات تجريبية (Mock Data). للتكامل مع API الحقيقي:

1. أنشئ ملف `services/api.js`:

```javascript
export const fetchProducts = async () => {
  const response = await fetch('/api/method/pos_next.api.items.get_items')
  return response.json()
}

export const createInvoice = async (data) => {
  const response = await fetch('/api/method/pos_next.api.invoices.create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return response.json()
}
```

2. استخدمها في `App.jsx`:

```javascript
useEffect(() => {
  fetchProducts().then(setProducts)
}, [])
```

## الاختبارات

تم إضافة اختبارات Jest لـ:
- ✅ CartItem (زيادة/إنقاص/حذف)
- ✅ TotalsPanel (حسابات الإجماليات)
- ✅ Keypad (إدخال الأرقام)
- ✅ ProductCard (عرض المنتج والخصومات)

### تشغيل الاختبارات

```bash
npm test
```

### إضافة اختبارات جديدة

أنشئ ملف في `__tests__/` بامتداد `.test.jsx`:

```javascript
import { render, screen } from '@testing-library/react'
import MyComponent from '../MyComponent'

test('renders correctly', () => {
  render(<MyComponent />)
  expect(screen.getByText('Hello')).toBeInTheDocument()
})
```

## المساهمة

لإضافة مكونات جديدة:

1. أنشئ الملف في `ui/components/`
2. استخدم نفس نمط الكود الموجود
3. أضف PropTypes إن أمكن
4. أضف اختبارات في `__tests__/`
5. وثّق المكون في التعليقات

## الدعم والتواصل

- **الوثائق الكاملة**: في هذا الملف
- **المشاكل المعروفة**: راجع GitHub Issues
- **التحديثات**: راجع CHANGELOG.md

## الترخيص

نفس ترخيص pos_next الأساسي.

---

**تم التطوير بواسطة**: POS Next Team  
**الإصدار**: 1.0.0  
**آخر تحديث**: ديسمبر 2025

