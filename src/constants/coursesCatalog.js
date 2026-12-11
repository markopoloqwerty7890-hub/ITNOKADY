import { ORBIT_COURSES } from "./courses";
import folderRedIcon from "../assets/courses/folder-red.svg";
import groupRedIcon from "../assets/courses/group-red.svg";
import certificateRedIcon from "../assets/courses/certificate-red.svg";
import supportRedIcon from "../assets/courses/support-red.svg";
import businessCenterRedIcon from "../assets/courses/business-center-red.svg";
import stepSelectIcon from "../assets/courses/step-select.svg";
import stepBookIcon from "../assets/courses/step-book.svg";
import stepFolderIcon from "../assets/courses/step-folder.svg";
import stepTrophyIcon from "../assets/courses/step-trophy.svg";
import teacher1Img from "../assets/courses/teacher-1.png";
import teacher2Img from "../assets/courses/teacher-2.png";
import teacher3Img from "../assets/courses/teacher-3.png";

const ORBIT_ICONS = Object.fromEntries(
  ORBIT_COURSES.map((course) => [course.id, course])
);

export const COURSE_CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "programming", label: "Программирование" },
  { id: "design", label: "Дизайн" },
  { id: "mobile", label: "Мобильная разработка" },
  { id: "ai", label: "AI" },
];

export const COURSES_CATALOG = [
  {
    slug: "design",
    title: "Дизайн",
    categories: ["design"],
    icon: ORBIT_ICONS.design.icon,
    shortDescription:
      "Создавайте яркие визуальные проекты, логотипы, постеры, и фирменный стиль с нуля",
    detailDescription:
      "Практическое обучение по международным стандартам от экспертов из ведущих IT-компаний мира. Освойте композицию, типографику, графические редакторы и UI/UX-инструменты на реальных проектах для портфолио.",
    duration: "4 месяца",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "graphic-basics", title: "Основы Графического дизайна", price: 4800 },
      { id: "graphic-design", title: "Графический дизайн", price: 4800 },
      { id: "ui-ux-design", title: "UI/UX дизайн", price: 4800 },
      { id: "web-design", title: "WEB дизайн", price: 4800 },
    ],
  },
  {
    slug: "frontend",
    title: ORBIT_ICONS.code.label,
    categories: ["programming"],
    icon: ORBIT_ICONS.code.icon,
    shortDescription:
      "Освойте современную верстку, React и Next.js для создания быстрых веб-приложений",
    detailDescription:
      "Пошаговая программа от основ HTML и CSS до разработки интерактивных интерфейсов на React и Next.js. Вы научитесь работать с API, адаптировать проекты и публиковать готовые сайты.",
    duration: "6 месяцев",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "html-css", title: "HTML5, CSS3 и адаптивная верстка", price: 4800 },
      { id: "js-core", title: "JavaScript и работа с DOM", price: 4800 },
      { id: "react-ts", title: "React и управление состоянием", price: 4800 },
      { id: "nextjs-prod", title: "Next.js и деплой проектов", price: 4800 },
    ],
  },
  {
    slug: "python",
    title: ORBIT_ICONS.python.label,
    categories: ["programming", "ai"],
    icon: ORBIT_ICONS.python.icon,
    shortDescription:
      "Изучите универсальный язык программирования для веб-бэкенда, ботов и анализа данных",
    detailDescription:
      "Курс охватывает базовый синтаксис Python, работу с базами данных, создание API и автоматизацию задач. Подходит как для старта в разработке, так и для перехода в Data и AI.",
    duration: "5 месяцев",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "py-syntax", title: "Основы Python и алгоритмы", price: 4800 },
      { id: "py-oop", title: "ООП и работа с данными", price: 4800 },
      { id: "py-backend", title: "Django / FastAPI и базы данных", price: 4800 },
      { id: "py-project", title: "Финальный командный проект", price: 4800 },
    ],
  },
  {
    slug: "javascript",
    title: ORBIT_ICONS.js.label,
    categories: ["programming", "mobile"],
    icon: ORBIT_ICONS.js.icon,
    shortDescription:
      "Научитесь создавать динамические веб-сервисы и кроссплатформенные приложения на JS",
    detailDescription:
      "Глубокое погружение в современный JavaScript, асинхронное программирование, работу с клиентской и серверной логикой, а также создание интерфейсов и мобильных прототипов.",
    duration: "4 месяца",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "js-basics", title: "Синтаксис ES6+ и структуры данных", price: 4800 },
      { id: "js-async", title: "Асинхронность и REST API", price: 4800 },
      { id: "js-node", title: "Node.js и серверная часть", price: 4800 },
      { id: "js-app", title: "Практика на реальном приложении", price: 4800 },
    ],
  },
  {
    slug: "java",
    title: ORBIT_ICONS.java.label,
    categories: ["programming", "mobile"],
    icon: ORBIT_ICONS.java.icon,
    shortDescription:
      "Освойте объектно-ориентированное программирование и разработку Android-приложений",
    detailDescription:
      "Фундаментальный курс по Java для создания надежных корпоративных сервисов и мобильных приложений под Android. Много практики с архитектурой кода и тестированием.",
    duration: "6 месяцев",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "java-core", title: "Java Core и ООП", price: 4800 },
      { id: "java-collections", title: "Коллекции, потоки и базы данных", price: 4800 },
      { id: "java-android", title: "Мобильная разработка на Android", price: 4800 },
      { id: "java-spring", title: "Spring Boot и API-сервисы", price: 4800 },
    ],
  },
  {
    slug: "ai",
    title: ORBIT_ICONS.ai.label,
    categories: ["ai"],
    icon: ORBIT_ICONS.ai.icon,
    shortDescription:
      "Применяйте нейросети и машинное обучение для автоматизации работы и создания продуктов",
    detailDescription:
      "Практический курс по работе с современными AI-инструментами, промпт-инжинирингом, автоматизацией рабочих процессов и интеграцией нейросетей в реальные бизнес-задачи.",
    duration: "3 месяца",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "ai-tools", title: "Генеративные нейросети и промптинг", price: 4800 },
      { id: "ai-automation", title: "Автоматизация процессов с AI", price: 4800 },
      { id: "ai-api", title: "Интеграция LLM и AI API", price: 4800 },
      { id: "ai-capstone", title: "Итоговый AI-проект", price: 4800 },
    ],
  },
  {
    slug: "csharp",
    title: ORBIT_ICONS.csharp.label,
    categories: ["programming", "mobile"],
    icon: ORBIT_ICONS.csharp.icon,
    shortDescription:
      "Разработка веб-систем, десктопных и кроссплатформенных приложений на платформе .NET",
    detailDescription:
      "Изучите язык C# и экосистему .NET с нуля: от базовых конструкций и ООП до разработки веб-сервисов и кроссплатформенных клиентских решений.",
    duration: "5 месяцев",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "cs-basics", title: "Основы C# и типы данных", price: 4800 },
      { id: "cs-oop", title: "ООП и LINQ", price: 4800 },
      { id: "cs-aspnet", title: "ASP.NET Core и базы данных", price: 4800 },
      { id: "cs-mobile", title: "Кроссплатформенная разработка .NET MAUI", price: 4800 },
    ],
  },
  {
    slug: "cpp",
    title: ORBIT_ICONS.cpp.label,
    categories: ["programming"],
    icon: ORBIT_ICONS.cpp.icon,
    shortDescription:
      "Системное программирование, алгоритмы и высокопроизводительные вычисления на C++",
    detailDescription:
      "Курс для тех, кто хочет глубоко понимать устройство памяти, алгоритмы и структуры данных. Отличная база для системной разработки, олимпиадного программирования и движков.",
    duration: "5 месяцев",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "cpp-syntax", title: "Синтаксис и работа с памятью", price: 4800 },
      { id: "cpp-algos", title: "Алгоритмы и структуры данных", price: 4800 },
      { id: "cpp-oop", title: "ООП и стандартная библиотека STL", price: 4800 },
      { id: "cpp-practice", title: "Практикум по производительному коду", price: 4800 },
    ],
  },
  {
    slug: "gamedev",
    title: ORBIT_ICONS.gamedev.label,
    categories: ["programming", "design"],
    icon: ORBIT_ICONS.gamedev.icon,
    shortDescription:
      "Создавайте собственные 2D и 3D игры: от механик и логики до визуала и публикации",
    detailDescription:
      "Комплексная программа по разработке игр: проектирование геймплея, написание игровой логики, настройка графики, физики и сборка собственного игрового проекта.",
    duration: "5 месяцев",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "gd-design", title: "Основы геймдизайна и прототипирования", price: 4800 },
      { id: "gd-2d", title: "Разработка 2D-игр и физика", price: 4800 },
      { id: "gd-3d", title: "Работа с 3D-сценами и логикой", price: 4800 },
      { id: "gd-release", title: "Оптимизация и публикация игры", price: 4800 },
    ],
  },
];

export const COURSE_BENEFITS = [
  {
    id: "projects",
    title: "Реальные проекты",
    description: "Практика на реальных задачах",
    icon: folderRedIcon,
    column: "left",
  },
  {
    id: "mentors",
    title: "Наставники",
    description: "Поддержка опытных преподавателей",
    icon: groupRedIcon,
    column: "left",
  },
  {
    id: "certificate",
    title: "Сертификат",
    description: "Официальный сертификат по окончании",
    icon: certificateRedIcon,
    column: "right",
  },
  {
    id: "support",
    title: "Поддержка",
    description: "Помощь и ответы на вопросы",
    icon: supportRedIcon,
    column: "right",
  },
  {
    id: "career",
    title: "Трудоустройство",
    description: "Помощь в поиске работы после курса",
    icon: businessCenterRedIcon,
    column: "center",
  },
];

export const LEARNING_STEPS = [
  {
    id: "select",
    title: "Выберите курс",
    description: "Выберите направление и подходящую программу",
    icon: stepSelectIcon,
    isBakedCircle: true,
  },
  {
    id: "theory",
    title: "Изучаете теорию",
    description: "Осваиваете ключевые инструменты на понятных примерах",
    icon: stepBookIcon,
    isBakedCircle: false,
  },
  {
    id: "practice",
    title: "Выполняете проекты",
    description: "Работайте над реальными проектами для портфолио",
    icon: stepFolderIcon,
    isBakedCircle: false,
  },
  {
    id: "career",
    title: "Защита и старт карьеры",
    description: "Завершаете курс и получаете помощь с трудоустройством",
    icon: stepTrophyIcon,
    isBakedCircle: false,
  },
];

export const TEACHERS = [
  {
    id: "teacher-1",
    name: "Александр П.",
    role: "Senior Frontend-разработчик",
    experience: "Опыт работы 7 лет",
    avatar: teacher1Img,
  },
  {
    id: "teacher-2",
    name: "Дмитрий С.",
    role: "Lead UI/UX дизайнер",
    experience: "Опыт работы 7 лет",
    avatar: teacher2Img,
  },
  {
    id: "teacher-3",
    name: "Артём В.",
    role: "Python & AI разработчик",
    experience: "Опыт работы 7 лет",
    avatar: teacher3Img,
  },
];

export function getCourseBySlug(slug) {
  return COURSES_CATALOG.find((course) => course.slug === slug) ?? null;
}

export function formatPriceTmt(amount) {
  return `${amount.toLocaleString("ru-RU").replace(/\u00a0/g, " ")} тмт.`;
}

// Existing direction and pricing catalog retained from main. The new courses
// landing page uses the separate COURSES_CATALOG exports above.

// ============================================================================
//  IT NOKADY — КАТАЛОГ НАПРАВЛЕНИЙ И КУРСОВ (ЕДИНСТВЕННОЕ МЕСТО С ДАННЫМИ)
// ============================================================================
//  Файл: src/constants/coursesCatalog.js
//
//  СТРУКТУРА:
//    НАПРАВЛЕНИЕ (Python, Java, Frontend ...) — это иконка на орбите и страница
//    /courses/<id>. Внутри направления — несколько ОТДЕЛЬНЫХ КУРСОВ (уровней),
//    каждый можно выбрать независимо:
//
//      Python
//        ├─ Основы Python              (цена)
//        ├─ Продвинутый Python         (цена)
//        └─ ...
//
//  ПОЛЯ НАПРАВЛЕНИЯ:
//    id           — код (латиница). ДОЛЖЕН совпадать с id в ORBIT_COURSES
//                   (src/constants/courses.js). Попадает в адрес /courses/<id>.
//    title        — название направления;
//    description  — описание направления (текст слева на странице);
//    courses      — список курсов направления.
//
//  ПОЛЯ КУРСА:
//    id           — уникальный код КУРСА во всём каталоге (латиница, без пробелов);
//                   после запуска сайта не менять;
//    title        — название курса;
//    description  — краткое описание курса;
//    price        — стоимость в ТМТ (ЧИСЛО).
//
//  ВСЕ НАЗВАНИЯ, ОПИСАНИЯ И ЦЕНЫ НИЖЕ — ВРЕМЕННЫЕ. Замените их своими.
//  Количество курсов в направлении может быть любым (от 1), оно разное
//  у разных направлений. Итоги и скидки НИГДЕ не пишутся вручную — всё
//  считается автоматически (src/lib/coursePricing.js).
// ============================================================================

// Подпись валюты в расчётах (пример: "9 000 ТМТ")
export const CURRENCY_LABEL = "ТМТ";
// Подпись валюты в таблице курсов (пример: "4 800 тмт.")
export const CURRENCY_LABEL_TABLE = "тмт.";

// ----------------------------------------------------------------------------
//  ПРАВИЛА СКИДОК — считаются ОТДЕЛЬНО ВНУТРИ КАЖДОГО НАПРАВЛЕНИЯ
// ----------------------------------------------------------------------------
//  Выбран 1 курс направления                   → 0%
//  Выбрано 2+ курсов направления, но не все    → partialPercent (25%)
//  Выбраны ВСЕ курсы направления               → fullPercent    (40%)
//  Скидки НЕ складываются: 40% заменяет 25%.
//  Направления между собой НЕ влияют друг на друга.
//  Скидка "все курсы" возможна, если в направлении минимум
//  minCoursesForDiscount курсов (иначе единственный курс остаётся без скидки).
export const DISCOUNT_RULES = {
  minCoursesForDiscount: 2, // с какого количества курсов в направлении начинается скидка
  partialPercent: 25, // скидка при выборе нескольких (но не всех) курсов направления
  fullPercent: 40, // скидка при выборе ВСЕХ курсов направления
};

// ----------------------------------------------------------------------------
//  НАПРАВЛЕНИЯ И КУРСЫ
//  Чтобы ДОБАВИТЬ курс в направление — добавьте строку в его courses.
//  Чтобы ДОБАВИТЬ направление — см. INSTALLATION.md, раздел "Как добавить".
// ----------------------------------------------------------------------------
export const DIRECTIONS = [
  // ──────────────── НАПРАВЛЕНИЕ: JAVA ────────────────
  {
    id: "java", // адрес страницы: /courses/java; совпадает с id в ORBIT_COURSES
    title: "Java", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления Java. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "java-1",
        title: "Java — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "java-2",
        title: "Java — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1500, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "java-3",
        title: "Java — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2000, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: PYTHON ────────────────
  {
    id: "python", // адрес страницы: /courses/python; совпадает с id в ORBIT_COURSES
    title: "Python", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления Python. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "python-1",
        title: "Основы Python", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "python-2",
        title: "Продвинутый Python", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1600, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "python-3",
        title: "Python для работы с данными", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "python-4",
        title: "Python для разработки", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2600, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: C++ ────────────────
  {
    id: "cpp", // адрес страницы: /courses/cpp; совпадает с id в ORBIT_COURSES
    title: "C++", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления C++. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "cpp-1",
        title: "C++ — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "cpp-2",
        title: "C++ — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1700, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "cpp-3",
        title: "C++ — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "cpp-4",
        title: "C++ — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2700, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: C# ────────────────
  {
    id: "csharp", // адрес страницы: /courses/csharp; совпадает с id в ORBIT_COURSES
    title: "C#", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления C#. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "csharp-1",
        title: "C# — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "csharp-2",
        title: "C# — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1500, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "csharp-3",
        title: "C# — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "csharp-4",
        title: "C# — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2500, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: JAVASCRIPT ────────────────
  {
    id: "js", // адрес страницы: /courses/js; совпадает с id в ORBIT_COURSES
    title: "JavaScript", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления JavaScript. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "js-1",
        title: "JavaScript — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "js-2",
        title: "JavaScript — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1600, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "js-3",
        title: "JavaScript — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "js-4",
        title: "JavaScript — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2600, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: UI/UX DESIGN ────────────────
  {
    id: "design", // адрес страницы: /courses/design; совпадает с id в ORBIT_COURSES
    title: "UI/UX Design", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления UI/UX Design. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "design-1",
        title: "UI/UX Design — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "design-2",
        title: "UI/UX Design — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1700, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "design-3",
        title: "UI/UX Design — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "design-4",
        title: "UI/UX Design — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2700, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: GAMEDEV ────────────────
  {
    id: "gamedev", // адрес страницы: /courses/gamedev; совпадает с id в ORBIT_COURSES
    title: "GameDev", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления GameDev. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "gamedev-1",
        title: "GameDev — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "gamedev-2",
        title: "GameDev — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1500, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "gamedev-3",
        title: "GameDev — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "gamedev-4",
        title: "GameDev — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2500, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: OFFICE ────────────────
  {
    id: "office", // адрес страницы: /courses/office; совпадает с id в ORBIT_COURSES
    title: "Office", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления Office. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "office-1",
        title: "Office — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "office-2",
        title: "Office — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1600, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "office-3",
        title: "Office — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "office-4",
        title: "Office — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2600, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: ПРОФЕССИИ ────────────────
  {
    id: "worker", // адрес страницы: /courses/worker; совпадает с id в ORBIT_COURSES
    title: "Профессии", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления Профессии. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "worker-1",
        title: "Профессии — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "worker-2",
        title: "Профессии — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1700, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "worker-3",
        title: "Профессии — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "worker-4",
        title: "Профессии — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2700, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: AI ────────────────
  {
    id: "ai", // адрес страницы: /courses/ai; совпадает с id в ORBIT_COURSES
    title: "AI", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления AI. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "ai-1",
        title: "AI — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "ai-2",
        title: "AI — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1500, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "ai-3",
        title: "AI — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2000, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "ai-4",
        title: "AI — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2500, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: ИНДИВИДУАЛЬНЫЙ ПОДХОД ────────────────
  {
    id: "usergear", // адрес страницы: /courses/usergear; совпадает с id в ORBIT_COURSES
    title: "Индивидуальный подход", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления Индивидуальный подход. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "usergear-1",
        title: "Индивидуальный подход — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "usergear-2",
        title: "Индивидуальный подход — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1600, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "usergear-3",
        title: "Индивидуальный подход — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2100, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "usergear-4",
        title: "Индивидуальный подход — курс 4 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2600, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

  // ──────────────── НАПРАВЛЕНИЕ: FRONTEND ────────────────
  {
    id: "code", // адрес страницы: /courses/code; совпадает с id в ORBIT_COURSES
    title: "Frontend", // ← НАЗВАНИЕ НАПРАВЛЕНИЯ
    description:
      "Временное описание направления Frontend. Замените этот текст в файле src/constants/coursesCatalog.js.", // ← ОПИСАНИЕ НАПРАВЛЕНИЯ
    courses: [
      {
        id: "code-1",
        title: "Frontend — курс 1 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1200, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "code-2",
        title: "Frontend — курс 2 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 1700, // ← ЦЕНА КУРСА (ТМТ)
      },
      {
        id: "code-3",
        title: "Frontend — курс 3 (временное название)", // ← НАЗВАНИЕ КУРСА
        description: "Краткое описание курса — временный текст, замените его.", // ← ОПИСАНИЕ КУРСА
        price: 2200, // ← ЦЕНА КУРСА (ТМТ)
      },
    ],
  },

];

// ----------------------------------------------------------------------------
//  Вспомогательные функции (ничего менять не нужно)
// ----------------------------------------------------------------------------
export function getDirectionById(id) {
  return DIRECTIONS.find((direction) => direction.id === id) ?? null;
}

// Сумма всех курсов направления (без скидки)
export function getDirectionTotal(direction) {
  return direction.courses.reduce((sum, course) => sum + course.price, 0);
}
