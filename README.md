# عدسة - مدونة التصوير الفوتوغرافي (React + React Router)

## تشغيل المشروع على جهازك

المطلوب Node.js 18 أو أحدث.

```bash
npm install
npm run dev
```
افتح الرابط اللي هيظهر في التيرمنال (غالباً http://localhost:5173).

## تجهيز ورفع نسخة GitHub Pages

المشروع مضبوط للنشر على `https://mohamedashraf-web.github.io/Blog/`، مع `BrowserRouter` و`basename="/Blog"`، ونسخة `404.html` بتتعمل تلقائياً جوه `dist` بعد البناء.

### أسهل طريقة: GitHub Actions

1. فك ضغط ملف المشروع وافتح فولدر `adasa-blog` في VS Code.
2. تأكد إن ملفات المشروع ظاهرة في Explorer، ومنها `package.json` و`vite.config.js` و`.github/workflows/deploy.yml`.
3. شغّل `npm run build` من Terminal في VS Code. لازم تلاقي فولدر `dist` اتعمل، وجواه `index.html` و`404.html` و`assets`.
4. ارفع ملفات المشروع على الريبو بتاعك في GitHub واعمل commit وpush على فرع `main`، أو استخدم زر Sync Changes في VS Code بعد تسجيل الدخول لـ GitHub.
5. في GitHub افتح الريبو `Blog` ثم **Settings → Pages**. تحت **Build and deployment** اختار **GitHub Actions** كمصدر النشر. لو ظهر اقتراح workflow اختار الموجود باسم **Deploy to GitHub Pages**.
6. افتح تبويب **Actions** وانتظر لحد ما تشغيل **Deploy to GitHub Pages** يبقى أخضر. بعد كده افتح `https://mohamedashraf-web.github.io/Blog/`.

بعد كل push على `main`، GitHub Actions هيبني الموقع وينشر محتويات `dist` تلقائياً. متحتاجش ترفع فولدر `dist` بنفسك في طريقة Actions.

### اختبار محلي

```bash
npm run build
npm run preview
```
افتح الرابط اللي هيظهر. وفي النشر، جرّب الصفحة الرئيسية، `/Blog/blog`، رابط تدوينة، وعنوان غلط. ملف `dist/404.html` بيساعد GitHub Pages يحمّل تطبيق React عند فتح رابط داخلي أو عمل refresh عليه؛ بعد تحميل التطبيق، React Router يعرض صفحة التدوينة أو صفحة 404 الخاصة بالمشروع.

## الصفحات
| المسار | الصفحة |
|---|---|
| `/` | الرئيسية |
| `/blog` | المدونة: بحث، تصنيف، Grid/List، وPagination |
| `/blog/:slug` | تفاصيل التدوينة |
| `/about` `/terms` `/privacy` | من نحن، الشروط، الخصوصية |
| `*` | صفحة 404 لأي مسار أو تدوينة غير موجودة |

الداتا موجودة في `src/data/posts.json` وبتتقري من `src/api.js`.
