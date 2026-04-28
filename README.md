# Nekvan Furniture Landing (Svelte + Tailwind)

Одностраничный брутальный лендинг студии металлической мебели. Сборка на Svelte + Vite, стилизация через Tailwind с кастомными утилитами под шум, сетку и «сварные» разделители.

## Быстрый старт

```bash
npm install
npm run dev    # режим разработки
npm run build  # продакшн-сборка в dist/
npm run preview -- --host 0.0.0.0 --port 4173  # локальный просмотр сборки
```

## Деплой на GitHub Pages

1. **Подготовьте репозиторий**
   ```bash
   git init
   git add .
   git commit -m "init"
   git remote add origin git@github.com:<user>/<repo>.git
   ```

2. **Установите базовый путь** — GitHub Pages обслуживает сайт по адресу `https://<user>.github.io/<repo>/`, поэтому перед деплоем задайте переменную окружения с путём репозитория (с ведущими и завершающими слэшами):
   ```bash
   set "VITE_BASE_PATH=/<repo>/"      # PowerShell / cmd
   # либо
   VITE_BASE_PATH=/<repo>/ npm run deploy  # bash/zsh
   ```

3. **Запустите деплой** – команда `npm run deploy` собирает проект и публикует содержимое `dist/` в ветку `gh-pages` через пакет `gh-pages`.

4. **Включите Pages** – в настройках репозитория GitHub откройте *Settings → Pages* и выберите источник `Deploy from branch` → `gh-pages` → `/ (root)`. Через пару минут сайт будет доступен по вашему Pages-URL.

> **Кастомный домен?** Настройте CNAME в настройках Pages и добавьте DNS-запись у регистратора. В этом случае `VITE_BASE_PATH` оставьте равным `'/'`.

## Структура

- `src/App.svelte` – контент и блоки лендинга.
- `src/app.css` – Tailwind директивы + кастомные утилити-классы для текстур.
- `tailwind.config.js` – палитра, шрифты и сканирование файлов.
- `vite.config.js` – подключён `base` c чтением `VITE_BASE_PATH` для GitHub Pages.

Готово к ручному или автоматическому деплою; можно обернуть в GitHub Actions при необходимости.
