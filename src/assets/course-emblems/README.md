# SVG-эмблемы курсов

Сюда кладутся SVG-файлы эмблем (по одному на курс), например `python.svg`, `java.svg`, `cpp.svg`.

Подключение — в одном файле: `emblems.jsx` (в этой же папке).

1. Положите `python.svg` в эту папку.
2. В `emblems.jsx` раскомментируйте строку
   `import pythonEmblem from "./python.svg";`
3. В объекте `COURSE_EMBLEMS` замените `python: null,` на `python: pythonEmblem,`.

Пока для курса стоит `null`, показывается иконка курса с орбиты (запасной вариант).

Рекомендации к SVG: квадратный `viewBox` (например `0 0 100 100`), без внешних
шрифтов и ссылок на картинки; цвет бренда — `#D30B22`.

Соответствие id → курс: java, python, cpp, csharp, js, design, gamedev, office,
worker (Профессии), ai, usergear (Индивидуальный подход), code (Frontend).
