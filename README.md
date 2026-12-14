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

## Заняття 3 — пости з React Hook Form (рішення)

Рішення заняття 3 (модуль 4): список постів з json-server і форма створення поста на React Hook Form зі схемою Zod, POST-запит через `fetch`, помилка сервера через `setError("root", …)` і хук `useToggle` з `usehooks-ts`.

Щоб запустити:

1. Скопіюй `.env.example` у `.env`: у ньому вже є адреса json-server.
2. В окремому терміналі запусти сервер командою `npx json-server db.json`.
3. У другому терміналі запусти застосунок командою `npm run dev`.
