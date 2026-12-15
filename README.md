# Willow Menu

Статический сайт-меню для кофейни **Willow** (SR / EN / RU), готовый к бесплатному деплою на **GitHub Pages**.

## Структура
- `index.html` — главная страница
- `styles.css` — оформление (включая светлую и тёмную тему)
- `menu-data.js` — все позиции, цены, переводы, Wi-Fi и ссылки
- `app.js` — логика переключения языков, навигации и галереи фото
- `img/` — фотографии блюд и обложка (`*.webp`)

## Как редактировать меню
Откройте `menu-data.js` (можно прямо на GitHub через кнопку редактирования) и поменяйте нужные цены, описания, Wi-Fi или ссылки.

## Как заменить фотографии
Замените соответствующий файл в папке `img/` (например, `img/cover1.webp` или `img/p01.webp`), сохранив то же имя файла. Для добавления нового фото положите его в `img/` (например, `img/p14.webp`) и добавьте `'p14'` в массив `ph` у нужного блюда в `menu-data.js`.

## Деплой на GitHub Pages
1. Создайте пустой публичный репозиторий на GitHub (например, `willow-menu`).
2. Запушьте этот проект:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial Willow menu"
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. В репозитории на GitHub откройте **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → **Save**
4. Через 1–2 минуты сайт станет доступен по адресу `https://<USERNAME>.github.io/<REPO>/`.
