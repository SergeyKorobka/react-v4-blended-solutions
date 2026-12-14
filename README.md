# React v4 — blended-заняття

Репозиторій з рішеннями blended-занять курсу React v4.

Рішення кожного заняття лежить в окремій гілці, наприклад `02-lesson-02-03-modules`. Гілка `main` містить базовий шаблон проєкту.

## Що є в шаблоні

- проєкт на Vite: React, TypeScript, React Compiler, ESLint;
- встановлені `modern-normalize`, `clsx`, `lucide-react` і `sonner`; у `src/main.tsx` підключено `modern-normalize` і глобальні стилі `src/index.css`;
- налаштовано аліас `@/` для папки `src`: імпорти з інших папок пиши через `@/`, а файли з тієї ж папки — відносним шляхом `./`;
- компонент `App` у `src/components/App/App.tsx`.

## Як почати

1. Склонуй репозиторій.
2. Перейди в гілку потрібного заняття, наприклад `02-lesson-02-03-modules`.
3. Встанови залежності і запусти проєкт:

   ```bash
   npm install
   npm run dev
   ```

## Перевірка

```bash
npm run lint
npm run build
```

Обидві команди мають виконатися без помилок.

## Заняття 4 — пости на Next.js (рішення)

Рішення заняття 4 (модулі 5–6): у цій гілці шаблон Vite замінено проєктом Next.js (App Router, Cache Components). Список постів з json-server у серверному компоненті всередині `<Suspense>`, пошук і фільтр за категорією в адресі через `nuqs`, сторінка поста з `notFound()`, кеш категорій через `"use cache"` і створення поста через Server Action з перевіркою Zod.

Щоб запустити:

1. Скопіюй `.env.example` у `.env.local` і впиши `API_URL=http://localhost:4000`.
2. В окремому терміналі запусти сервер командою `npm run api`.
3. У другому терміналі запусти застосунок командою `npm run dev`.

Сторінку `/posts/new` Next.js рендерить заздалегідь і під час збірки запитує категорії, тому `npm run build` теж запускай, коли працює `npm run api`.

### Додаткове завдання (рішення)

Редагування (`/posts/[id]/edit`, `updatePostAction`) і видалення (`DeleteButton`, `deletePostAction`) поста через Server Actions: після зміни даних дія викликає `revalidatePath` і переводить на потрібну сторінку через `redirect`.
