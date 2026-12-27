# TaskFlow — React Task Manager

A small but complete task manager built with **React 19 + Vite**. You can create,
edit, search, filter, sort and delete tasks, and everything is saved in the browser.

A clean front-end project: routing, forms with validation, a data layer, loading
skeletons, empty states, an error state and toast messages.

---

## English

### Features

- Create, edit and delete tasks in a modal form with per-field validation.
- Search by title or notes (debounced), filter by status and priority, sort by date or priority.
- Summary cards: all tasks, open, completed, overdue.
- Loading skeletons, empty state, error state with a retry button, toast confirmations.
- Data is saved in `localStorage`, so the list survives a page reload.
- Responsive layout, keyboard support (Esc closes modals) and an error boundary around the app.

### Requirements

- Node.js **20.19+ or 22.12+** — check with `node -v`
- npm (installed with Node)

### Run it

```bash
npm install
npm run dev
```

Open the address printed in the terminal (usually http://localhost:5173).

To build and preview the production version:

```bash
npm run build     # writes the static site to dist/
npm run preview   # serves dist/ locally
```

### Folder structure

```
src/
  api/          tasksApi.js (fake REST API) + storage.js (localStorage only)
  components/   small reusable UI pieces (Layout, TaskCard, FilterBar, modal, ...)
  context/      ToastContext.jsx - app-wide toast notifications
  data/         seed.js - the demo tasks used on the first run
  hooks/        useTasks.js (data + requests), useDebounce.js
  pages/        DashboardPage, AboutPage, NotFoundPage
  styles/       index.css - one stylesheet built on CSS variables
  utils/        dates.js, validateTask.js, taskFilters.js
  App.jsx       route table
  main.jsx      app entry: React root, router, toast provider, error boundary
```

### Main files

| File | What it does |
| --- | --- |
| `src/main.jsx` | Mounts React, wraps the app in `BrowserRouter`, `ToastProvider` and `ErrorBoundary`. |
| `src/App.jsx` | The routes: `/` (board), `/about`, and a catch-all 404 page, all inside `Layout`. |
| `src/components/Layout.jsx` | Header with navigation, the page area (`<Outlet />`) and the footer. |
| `src/pages/DashboardPage.jsx` | Owns the filter state and the modals; puts the page together. |
| `src/hooks/useTasks.js` | Loads the tasks and exposes `addTask`, `editTask`, `removeTask` with loading, saving and error flags. |
| `src/api/tasksApi.js` | Async functions that behave like a REST API: they wait, they can fail, they return data. |
| `src/api/storage.js` | The only file that touches `localStorage`. |
| `src/components/TaskFormModal.jsx` | Create/edit form, validation, inline errors, saving state. |
| `src/components/FilterBar.jsx` | Search box, status/priority/sort dropdowns, "New task" button. |
| `src/components/TaskList.jsx` | Chooses between skeletons, empty state and the task grid. |
| `src/utils/validateTask.js` | Pure validation function plus the labels for priorities and statuses. |
| `src/utils/taskFilters.js` | Search, filter and sort helpers, and the summary statistics. |

### Where the data lives

There is no back end yet. `src/api/tasksApi.js` reads and writes the tasks in
`localStorage` under the key `taskflow.tasks.v1`, and it waits ~320 ms before
answering so the UI has real loading and error states.

To connect a real server later, rewrite the four functions in that file
(`listTasks`, `createTask`, `updateTask`, `deleteTask`) with `fetch()` calls.
Nothing in the components or hooks has to change.

The demo data can be restored from the **About** page ("Restore demo tasks").

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload. |
| `npm run build` | Production build into `dist/`. |
| `npm run preview` | Serves the built `dist/` folder. |
| `npm run lint` | Runs oxlint over the project. |

### Possible next steps

- Connect a real API and add authentication.
- Add tests with Vitest and React Testing Library.
- Deploy the `dist/` folder to Netlify, Vercel or GitHub Pages.

---

## العربي

### المشروع بيعمل إيه

تطبيق صغير لإدارة المهام، مبني بـ **React 19 + Vite**. تقدر تضيف مهمة، تعدّلها،
تحذفها، تبحث فيها، تفلترها بالحالة أو الأولوية، وترتبها. كل البيانات بتتخزن في
المتصفح، فالقائمة بتفضل موجودة بعد ما تعمل Refresh.

المشروع فيه: تنقل بين صفحات بـ React Router، فورم فيه تحقق من المدخلات، طبقة
بيانات منفصلة، وحالات تحميل (Loading) وفاضي (Empty) وخطأ (Error) ورسائل تأكيد.

### المتطلبات

- Node.js إصدار **20.19 أو أحدث** (أو 22.12 أو أحدث) — اتأكد بـ `node -v`
- npm (بيتثبت مع Node)

### التشغيل

```bash
npm install
npm run dev
```

افتح العنوان اللي هيظهر في الترمنال (عادة http://localhost:5173).

ولو عايز تبني نسخة الإنتاج:

```bash
npm run build     # بيطلع الملفات في مجلد dist
npm run preview   # بيشغّل نسخة dist محليًا
```

### هيكل المجلدات

```
src/
  api/          ملف tasksApi (شبه REST API) وملف storage (التخزين في المتصفح)
  components/   مكونات صغيرة بتتكرر (Layout, TaskCard, FilterBar, الفورم)
  context/      ToastContext لإشعارات التأكيد
  data/         بيانات تجريبية أول مرة تفتح التطبيق
  hooks/        useTasks (البيانات والطلبات) و useDebounce
  pages/        صفحة اللوحة، صفحة About، وصفحة 404
  styles/       ملف CSS واحد مبني على متغيرات
  utils/        التواريخ، التحقق من المدخلات، الفلترة والترتيب
  App.jsx       جدول المسارات (Routes)
  main.jsx      نقطة البداية: React + Router + ToastProvider + ErrorBoundary
```

### أهم الملفات

| الملف | بيعمل إيه |
| --- | --- |
| `src/main.jsx` | بيبدأ React ويلف التطبيق في `BrowserRouter` و `ToastProvider` و `ErrorBoundary`. |
| `src/App.jsx` | المسارات: `/` اللوحة، `/about`، وأي مسار غلط بيروح لصفحة 404. |
| `src/pages/DashboardPage.jsx` | الصفحة الرئيسية: بتشيل حالة الفلاتر وتفتح الفورم وتدير الحذف. |
| `src/hooks/useTasks.js` | بيجيب المهام وبيوفر `addTask` و `editTask` و `removeTask` مع حالة التحميل والخطأ. |
| `src/api/tasksApi.js` | دوال async شكلها زي REST API: بتستنى شوية، وممكن تفشل، وبترجع البيانات. |
| `src/components/TaskFormModal.jsx` | فورم الإضافة والتعديل، فيه تحقق من المدخلات وأخطاء تحت كل حقل. |
| `src/utils/validateTask.js` | دالة تحقق (Validation) نقية، ومعاها أسماء الأولويات والحالات. |

### البيانات بتتخزن فين

مفيش باك إند لحد دلوقتي. `src/api/tasksApi.js` بيقرأ ويكتب في `localStorage`
تحت اسم `taskflow.tasks.v1`، وبيستنى حوالي 320 مللي ثانية قبل ما يرد، عشان
الواجهة يبقى عندها حالات تحميل وخطأ حقيقية تتعامل معاها.

لو حبيت توصله بسيرفر حقيقي بعدين، غيّر الدوال الأربعة في نفس الملف
(`listTasks`, `createTask`, `updateTask`, `deleteTask`) وخليها تستخدم `fetch()`.
مش هتحتاج تلمس أي مكوّن أو hook.

وفي صفحة **About** فيه زر "Restore demo tasks" بيرجّع البيانات التجريبية.

### الأوامر

| الأمر | بيعمل إيه |
| --- | --- |
| `npm run dev` | سيرفر التطوير مع تحديث تلقائي. |
| `npm run build` | نسخة الإنتاج في مجلد `dist`. |
| `npm run preview` | تشغيل مجلد `dist` محليًا. |
| `npm run lint` | فحص الكود بـ oxlint. |

### خطوات ممكنة بعد كده

- ربط المشروع بـ API حقيقي وإضافة تسجيل دخول.
- إضافة اختبارات بـ Vitest و React Testing Library.
- نشر مجلد `dist` على Netlify أو Vercel أو GitHub Pages.
