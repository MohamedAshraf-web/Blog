# عدسة - مدونة التصوير الفوتوغرافي (React + React Router)

## التشغيل
المطلوب: Node.js 18 أو أحدث.

```bash
npm install
npm run dev
```
افتح الرابط اللي بيظهر (غالباً http://localhost:5173).

للبناء النهائي: `npm run build` ثم `npm run preview`.

## الصفحات (Routing)
| المسار | الصفحة |
|---|---|
| `/` | الرئيسية |
| `/blog` | المدونة: بحث، فلترة بالتصنيف عن طريق قائمة اختيار (select) من غير navs & tabs، Grid/List، Pagination (6 تدوينات في الصفحة) |
| `/blog/:slug` | تفاصيل التدوينة |
| `/about` `/terms` `/privacy` | من نحن، شروط الاستخدام، سياسة الخصوصية |
| `*` | صفحة 404 لأي مسار غير موجود (وكمان لأي slug غلط) |

## الداتا
الداتا من ملف JSON في `src/data/posts.json` وبتتقرأ من `src/api.js` كأنها Response جاي من Backend (من غير APIs).

حالة الصفحة (البحث، التصنيف، العرض، رقم الصفحة) بتتخزن في الـ URL (`/blog?category=...&q=...&view=list&page=2`).
