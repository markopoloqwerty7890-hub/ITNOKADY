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
    lessonCount: 53,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "graphic-basics", title: "Основы Графического дизайна" },
      { id: "graphic-design", title: "Графический дизайн" },
      { id: "ui-ux-design", title: "UI/UX дизайн" },
      { id: "web-design", title: "WEB дизайн" },
    ],
  },
  {
    slug: "frontend",
    directionId: "code",
    title: ORBIT_ICONS.code.label,
    categories: ["programming"],
    icon: ORBIT_ICONS.code.icon,
    shortDescription:
      "Освойте современную верстку, React и Next.js для создания быстрых веб-приложений",
    detailDescription:
      "Пошаговая программа от основ HTML и CSS до разработки интерактивных интерфейсов на React и Next.js. Вы научитесь работать с API, адаптировать проекты и публиковать готовые сайты.",
    lessonCount: 40,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "html-css", title: "HTML5, CSS3 и адаптивная верстка" },
      { id: "js-core", title: "JavaScript и работа с DOM" },
      { id: "react-ts", title: "React и управление состоянием" },
      { id: "nextjs-prod", title: "Next.js и деплой проектов" },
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
    lessonCount: 57,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "py-syntax", title: "Основы Python и алгоритмы" },
      { id: "py-oop", title: "ООП и работа с данными" },
      { id: "py-backend", title: "Django / FastAPI и базы данных" },
      { id: "py-project", title: "Финальный командный проект" },
    ],
  },
  {
    slug: "javascript",
    directionId: "js",
    title: ORBIT_ICONS.js.label,
    categories: ["programming", "mobile"],
    icon: ORBIT_ICONS.js.icon,
    shortDescription:
      "Научитесь создавать динамические веб-сервисы и кроссплатформенные приложения на JS",
    detailDescription:
      "Глубокое погружение в современный JavaScript, асинхронное программирование, работу с клиентской и серверной логикой, а также создание интерфейсов и мобильных прототипов.",
    durationLabel: "195 часов",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "js-basics", title: "Синтаксис ES6+ и структуры данных" },
      { id: "js-async", title: "Асинхронность и REST API" },
      { id: "js-node", title: "Node.js и серверная часть" },
      { id: "js-app", title: "Практика на реальном приложении" },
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
    durationLabel: "186 часов",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "java-core", title: "Java Core и ООП" },
      { id: "java-collections", title: "Коллекции, потоки и базы данных" },
      { id: "java-android", title: "Мобильная разработка на Android" },
      { id: "java-spring", title: "Spring Boot и API-сервисы" },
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
    lessonCount: 8,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "ai-tools", title: "Генеративные нейросети и промптинг" },
      { id: "ai-automation", title: "Автоматизация процессов с AI" },
      { id: "ai-api", title: "Интеграция LLM и AI API" },
      { id: "ai-capstone", title: "Итоговый AI-проект" },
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
    lessonCount: 36,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "cs-basics", title: "Основы C# и типы данных" },
      { id: "cs-oop", title: "ООП и LINQ" },
      { id: "cs-aspnet", title: "ASP.NET Core и базы данных" },
      { id: "cs-mobile", title: "Кроссплатформенная разработка .NET MAUI" },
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
    lessonCount: 45,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "cpp-syntax", title: "Синтаксис и работа с памятью" },
      { id: "cpp-algos", title: "Алгоритмы и структуры данных" },
      { id: "cpp-oop", title: "ООП и стандартная библиотека STL" },
      { id: "cpp-practice", title: "Практикум по производительному коду" },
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
    lessonCount: 38,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "gd-design", title: "Основы геймдизайна и прототипирования" },
      { id: "gd-2d", title: "Разработка 2D-игр и физика" },
      { id: "gd-3d", title: "Работа с 3D-сценами и логикой" },
      { id: "gd-release", title: "Оптимизация и публикация игры" },
    ],
  },
  {
    slug: "office",
    directionId: "office",
    title: ORBIT_ICONS.office.label,
    categories: [],
    icon: ORBIT_ICONS.office.icon,
    shortDescription:
      "Документы, таблицы и презентации — уверенная работа на компьютере",
    detailDescription:
      "Практический курс по работе с Microsoft Office для повседневной учёбы и рабочих задач: оформление документов, работа с таблицами и подготовка презентаций.",
    durationLabel: "24 занятия",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "office-word", title: "Работа с текстовыми документами" },
      { id: "office-excel", title: "Электронные таблицы и формулы" },
      { id: "office-powerpoint", title: "Создание презентаций" },
      { id: "office-practice", title: "Практикум по офисным задачам" },
    ],
  },
  {
    slug: "usergear",
    directionId: "usergear",
    title: ORBIT_ICONS.usergear.label,
    categories: [],
    icon: ORBIT_ICONS.usergear.icon,
    shortDescription:
      "Настройка, администрирование и поддержка операционной системы Windows",
    detailDescription:
      "Курс по работе с операционной системой Windows в контексте системного администрирования: настройка системы, управление пользовательской средой и базовое обслуживание рабочих станций.",
    lessonCount: 8,
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "win-setup", title: "Установка и настройка Windows" },
      { id: "win-admin", title: "Управление пользователями и правами" },
      { id: "win-network", title: "Сетевые настройки и безопасность" },
      { id: "win-support", title: "Диагностика и поддержка рабочих мест" },
    ],
  },
  {
    slug: "devops",
    directionId: "devops",
    title: ORBIT_ICONS.devops.label,
    categories: [],
    icon: ORBIT_ICONS.devops.icon,
    shortDescription:
      "Linux, автоматизация и надёжное развёртывание IT-систем",
    detailDescription:
      "Программа объединяет системное администрирование Linux и практики DevOps: работу в серверной среде, автоматизацию доставки изменений и поддержку стабильной инфраструктуры.",
    durationLabel: "87 часов",
    hasCertificate: true,
    hasPractice: true,
    modules: [
      { id: "devops-linux", title: "Системное администрирование Linux" },
      { id: "devops-automation", title: "Автоматизация процессов и CI/CD" },
      { id: "devops-containers", title: "Контейнеризация и инфраструктура" },
      { id: "devops-ops", title: "Мониторинг и надёжная эксплуатация" },
    ],
  },
  {
    slug: "data-science",
    directionId: "data-science",
    title: ORBIT_ICONS["data-science"].label,
    categories: ["ai"],
    icon: ORBIT_ICONS["data-science"].icon,
    shortDescription:
      "Data Science / Machine Learning — обучение сбору, обработке и анализу данных",
    detailDescription:
      "Комплексная программа по Data Science и Machine Learning: знакомство с Big Data, исследование предметных областей и применение методов машинного обучения для обработки и анализа данных.",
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

// The landing page uses COURSES_CATALOG for course descriptions. This catalog
// is the single source of prices and discount rules used by course selection.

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
//    price        — полная стоимость в ТМТ;
//    price25      — указанная в прайсе стоимость со скидкой 25%;
//    price40      — указанная в прайсе стоимость со скидкой 40%;
//    discountEligible=false — отдельная позиция, к которой скидки не применяются.
//
//  Направления без подтверждённых цен помечаются pricingAvailable=false и
//  не попадают в расчёт до получения прайса. Пакетные суммы, указанные в
//  исходном документе, задаются в discountGroups и имеют приоритет для пакета.
//  Остальные суммы рассчитываются в src/lib/coursePricing.js.
// ============================================================================

// Подпись валюты в расчётах (пример: "9 000 ТМТ")
export const CURRENCY_LABEL = "ТМТ";
// Подпись валюты в таблице курсов (пример: "4 800 тмт.")
export const CURRENCY_LABEL_TABLE = "тмт.";

// ----------------------------------------------------------------------------
//  ПРАВИЛА СКИДОК — считаются отдельно внутри направления и его групп цен
// ----------------------------------------------------------------------------
//  Выбран 1 курс направления                   → 0%
//  Выбрано 2+ курсов направления, но не все    → partialPercent (25%)
//  Выбраны ВСЕ курсы направления               → fullPercent    (40%)
//  Скидки НЕ складываются: 40% заменяет 25%.
//  Другие направления и дополнительные позиции без скидки не влияют на выбор.
//  Полная скидка применяется только когда выбраны все курсы соответствующей группы.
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
// Описания опираются на названия и подтверждённый уровень отдельных курсов.
// Подробные поурочные программы для части курсов в проекте не хранятся.
const COURSE_DESCRIPTIONS = {
  "java-1": "«Основы программирования» знакомит с базовыми принципами создания программ и логикой решения задач. Это стартовый этап для тех, кто хочет понять, как устроена разработка, прежде чем выбрать язык и специализацию.",
  "java-2": "«Java (базовый)» — начальный курс по разработке на Java. Он помогает перейти от знакомства с программированием к написанию собственных программ и заложить основу для дальнейшего изучения Java-разработки.",
  "java-3": "«Java (продвинутый)» предназначен для продолжения изучения Java после базового уровня. Курс развивает навыки работы с языком, необходимые для решения более сложных задач в приложениях и серверных системах; точный перечень тем следует сверить с учебной программой.",
  "java-4": "«Разработка веб-приложений Java» посвящён применению Java при создании веб-сервисов и приложений. Направление связано с работой backend-разработчика, который реализует серверную часть веб-продуктов.",
  "python-op": "«ОП — Основы программирования» — отдельный вводный курс, который помогает освоить базовую логику программирования до перехода к конкретному языку. Он подойдёт тем, кому важно начать с принципов решения задач и устройства программ.",
  "python-1": "«Python (базовый)» вводит в разработку на Python и предназначен для начинающих. Курс даёт основу для написания простых программ и продолжения обучения в автоматизации, веб-разработке или работе с данными; точные темы нужно уточнить по программе.",
  "python-2": "«Python (продвинутый)» рассчитан на продолжение обучения после базового курса. Он помогает углубить навыки разработки на Python и готовит к более сложным программным задачам, однако конкретные технологии и темы в каталоге не перечислены.",
  "python-3": "«Python Django» посвящён веб-разработке с использованием Django. Django применяется для создания серверной части сайтов и веб-приложений; курс ориентирован на знакомство с этой специализацией backend-разработки.",
  "python-4": "«Python Data Science» знакомит с применением Python в анализе данных. Это направление включает работу с данными и построение выводов на их основе; набор библиотек, методов и практических заданий следует уточнить по учебной программе.",
  "cpp-1": "«ОП» — начальный курс основ программирования перед изучением C++. Он помогает освоить базовый подход к алгоритмическому решению задач; точная программа этого вводного курса в каталоге не указана.",
  "cpp-2": "«C++ (базовый)» знакомит с разработкой на C++ на начальном уровне. Обучение формирует основу для написания программ на языке и дальнейшего перехода к алгоритмам, системным задачам или разработке приложений.",
  "cpp-3": "«C++ (продвинутый)» предназначен для тех, кто продолжает обучение после базового уровня. Он развивает навыки программирования на C++ для более сложных задач; детали тем и инструментов требуют подтверждения учебной программой.",
  "csharp-1": "«ОП» — вводный этап перед изучением C#. Курс знакомит с основами программирования и логикой решения задач, необходимыми для последующего освоения языка и разработки программ.",
  "csharp-2": "«C# (базовый)» — начальный курс программирования на C#. Он помогает освоить язык и перейти к созданию собственных программ; дальнейшее применение C# зависит от специализации и последующего обучения.",
  "csharp-3": "«C# (продвинутый)» продолжает обучение языку после базового курса. Программа ориентирована на более сложные задачи разработки на C#, но её конкретные темы и используемые платформы в каталоге не раскрыты.",
  "js-1": "«HTML & CSS» — курс по основам структуры и оформления веб-страниц. Эти навыки применяются во frontend-разработке и позволяют создавать визуальную основу сайтов; уровень и конкретные темы сверх названия нужно сверить с программой.",
  "js-2": "«JavaScript Professional» посвящён профессиональному применению JavaScript. Язык используется для создания интерактивных веб-интерфейсов и программной логики; точный входной уровень и перечень тем в каталоге не указаны.",
  "js-3": "«React.js» посвящён разработке пользовательских интерфейсов с библиотекой React. Навык востребован во frontend-командах, создающих веб-приложения; содержание курса за пределами названия технологии следует уточнить по учебной программе.",
  "js-4": "«JavaScript (базовый)» — стартовый курс по языку JavaScript. Он знакомит с основой языка, применяемого для интерактивности веб-сайтов, и создаёт базу для дальнейшей frontend-разработки.",
  "js-5": "«JavaScript (продвинутый)» рассчитан на продолжение изучения JavaScript после базового уровня. Он помогает развивать навыки создания клиентской логики веб-приложений; конкретный список продвинутых тем в каталоге отсутствует.",
  "js-6": "«Angular Basic» знакомит с разработкой интерфейсов на Angular. Это инструмент frontend-разработки, применяемый при создании веб-приложений; курс обозначен как базовый, а детали практической программы требуют уточнения.",
  "js-7": "«Frontend Advanced» — продвинутый курс по frontend-разработке. Он ориентирован на продолжение подготовки к созданию пользовательской части веб-продуктов; точный набор языков, библиотек и проектов в доступных данных не указан.",
  "design-1": "«Основы дизайна и графические редакторы» знакомит с визуальными принципами и программами для создания графических материалов. Курс подходит для старта в графическом дизайне; конкретные редакторы и состав практических работ следует подтвердить по программе.",
  "design-2": "«Графический дизайн (продвинутый)» продолжает подготовку в области графического дизайна. Фокус — развитие навыков создания визуальных материалов для коммуникации и цифровых продуктов; условия поступления и темы курса в каталоге не раскрыты.",
  "design-3": "«UI Design» посвящён проектированию пользовательского интерфейса — визуальной части цифрового продукта, с которой взаимодействует пользователь. Курс связан с работой UI-дизайнера; инструменты и конкретные результаты обучения нужно уточнить по программе.",
  "design-4": "«UX Design» посвящён пользовательскому опыту и тому, насколько удобно человеку решать задачи с помощью цифрового продукта. Это направление работы UX-дизайнера; методы исследований и практические задания для этого курса в каталоге не перечислены.",
  "gamedev-1": "«C# (базовый)» в направлении Game Development даёт начальную основу языка C#, применяемого для программной логики игр. Курс может служить языковой базой для дальнейшего изучения разработки игр; связь с Unity в доступном описании не подтверждена.",
  "gamedev-2": "«Unity 3D» посвящён работе с игровым движком Unity для создания трёхмерных игр. Направление объединяет разработку игровых сцен и интерактивных проектов; конкретные инструменты и объём программирования следует уточнить по учебной программе.",
  "gamedev-3": "«Game Development (Game Design)» посвящён проектированию игр и их игрового опыта. Курс относится к геймдизайну — области, в которой формируют концепции, правила и структуру игры; конкретные задания программы не указаны.",
  "office-1": "«Microsoft Office» — практическое знакомство с офисным пакетом для повседневной учёбы и работы с документами. Состав приложений и операций, включённых в 24 занятия, в каталоге не указан, поэтому конкретные программы курса здесь не перечисляются.",
  "ai-1": "«AI Assisted Development» посвящён применению инструментов искусственного интеллекта как помощников в разработке. Курс рассматривает направление AI-поддержки рабочих задач; конкретные сервисы, сценарии и требования к начальному уровню следует уточнить у академии.",
  "usergear-1": "«Windows» — курс по работе с операционной системой Windows в контексте системного администрирования. Такие знания применяются при настройке и поддержке компьютеров и пользовательской среды; подробная программа восьми занятий в каталоге отсутствует.",
  "devops-linux": "«Системное администрирование Linux» знакомит с администрированием Linux-систем. Это основа для поддержки серверной инфраструктуры и дальнейшего изучения DevOps; конкретные дистрибутивы и темы 33-часового курса нужно сверить с учебной программой.",
  "devops-course": "«DevOps» знакомит с практикой взаимодействия разработки и эксплуатации программных систем. DevOps-специалисты помогают автоматизировать доставку изменений и поддерживать надёжную работу сервисов; конкретные инструменты и содержание 54-часового курса в каталоге не раскрыты.",
  "data-science-fundamentals": "«Data Science / Machine Learning Fundamentals» знакомит с основами Data Science и машинного обучения. Конкретные методы и инструменты программы в каталоге не перечислены.",
  "data-science-python": "«Python для Data Science» посвящён применению Python в работе с данными. Конкретные библиотеки и темы следует уточнить по программе.",
  "data-science-deep-learning": "«Deep Learning» посвящён глубокому обучению как области машинного обучения. Детали программы и используемые технологии в каталоге не указаны.",
  "data-science-big-data": "«Big Data» посвящён работе с большими объёмами информации. Конкретные платформы и технологии следует уточнить по учебной программе.",
  "code-1": "«HTML CSS» — начальный курс по созданию структуры и визуального оформления веб-страниц. Это фундамент frontend-разработки, позволяющий перейти к интерактивности и построению сайтов; точный состав тем в карточке курса не приведён.",
  "code-2": "«JavaScript (базовый)» в направлении Frontend знакомит с языком, который добавляет веб-страницам интерактивное поведение. Курс подходит для первого этапа изучения клиентской веб-разработки и дальнейшего движения по frontend-треку.",
  "code-3": "«JavaScript (продвинутый)» в направлении Frontend развивает знания языка для решения более сложных задач интерфейсной разработки. Уровень предполагает предварительное знакомство с JavaScript; конкретные темы и условия входа следует уточнить по программе.",
  "code-4": "«Frontend Advanced» завершает представленный в каталоге трек Frontend продвинутым уровнем. Курс связан с разработкой пользовательской части веб-сайтов и приложений; используемые технологии и итоговая практическая работа в доступных данных не указаны.",
};

function pricedCourse(id, title, price, price25, price40, extra = {}) {
  return {
    id,
    title,
    price,
    price25,
    price40,
    ...extra,
    description: COURSE_DESCRIPTIONS[id] ?? extra.description ?? "",
  };
}

function unavailableDirection(id, title) {
  return {
    id,
    title,
    description: "Актуальные программа и стоимость курса уточняются.",
    pricingAvailable: false,
    courses: [],
  };
}

export const DIRECTIONS = [
  {
    id: "java",
    title: "Java",
    description: "Выберите курсы Java.",
    courses: [
      pricedCourse("java-1", "Основы программирования", 4800, undefined, undefined, { durationLabel: "36 часов" }),
      pricedCourse("java-2", "Java (базовый)", 10000, undefined, undefined, { durationLabel: "60 часов" }),
      pricedCourse("java-3", "Java (продвинутый)", 10800, undefined, undefined, { durationLabel: "42 часа" }),
      pricedCourse("java-4", "Разработка веб-приложений Java", 13620, undefined, undefined, { durationLabel: "48 часов" }),
    ],
  },
  {
    id: "python",
    title: "Python",
    description: "Выберите основные курсы Python. ОП — отдельный курс и не входит в пакет.",
    discountGroups: [
      { id: "python-core", title: "Основные курсы Python", packagePrice40: 31100 },
    ],
    courses: [
      pricedCourse("python-op", "ОП — Основы программирования", 4800, 4800, 4800, {
        lessonCount: 12,
        discountEligible: false,
        discountGroupId: "python-op",
        discountGroupTitle: "Отдельный курс без скидки",
        description: "Отдельная стоимость, вне пакета основных курсов Python.",
      }),
      pricedCourse("python-1", "Python (базовый)", 12600, 9450, 7560, { lessonCount: 10, discountGroupId: "python-core" }),
      pricedCourse("python-2", "Python (продвинутый)", 15000, 11250, 9000, { lessonCount: 18, discountGroupId: "python-core" }),
      pricedCourse("python-3", "Python Django", 10800, 8100, 6500, { lessonCount: 13, discountGroupId: "python-core" }),
      pricedCourse("python-4", "Python Data Science", 13400, 10050, 8040, { lessonCount: 16, discountGroupId: "python-core" }),
    ],
  },
  {
    id: "cpp",
    title: "C++",
    description: "Курсы программирования на C++.",
    courses: [
      pricedCourse("cpp-1", "ОП", 4800, 3600, 2880, { lessonCount: 12 }),
      pricedCourse("cpp-2", "C++ (базовый)", 9500, 7125, 5700, { lessonCount: 16 }),
      pricedCourse("cpp-3", "C++ (продвинутый)", 13800, 10350, 8280, { lessonCount: 17 }),
    ],
  },
  {
    id: "csharp",
    title: "C#",
    description: "Курсы программирования на C#.",
    courses: [
      pricedCourse("csharp-1", "ОП", 4800, 3600, 2880, { lessonCount: 12 }),
      pricedCourse("csharp-2", "C# (базовый)", 7600, 5700, 4560, { lessonCount: 12 }),
      pricedCourse("csharp-3", "C# (продвинутый)", 8700, 6525, 5220, { lessonCount: 12 }),
    ],
  },
  {
    id: "js",
    title: "JavaScript",
    description: "Выберите курсы JavaScript.",
    courses: [
      pricedCourse("js-1", "HTML & CSS", 5500, undefined, undefined, { durationLabel: "30 часов" }),
      pricedCourse("js-2", "JavaScript Professional", 8400, undefined, undefined, { durationLabel: "24 часа" }),
      pricedCourse("js-3", "React.js", 9600, undefined, undefined, { durationLabel: "30 часов" }),
      pricedCourse("js-4", "JavaScript (базовый)", 4800, undefined, undefined, { durationLabel: "21 час" }),
      pricedCourse("js-5", "JavaScript (продвинутый)", 9200, undefined, undefined, { durationLabel: "30 часов" }),
      pricedCourse("js-6", "Angular Basic", 6800, undefined, undefined, { durationLabel: "21 час" }),
      pricedCourse("js-7", "Frontend Advanced", 8700, undefined, undefined, { durationLabel: "39 часов" }),
    ],
  },
  {
    id: "design",
    title: "Design и Web Design",
    description: "Выберите курс по графическому или веб-дизайну.",
    discountGroups: [
      { id: "design-core", title: "Design", packagePrice40: 8400 },
      { id: "web-design", title: "Web Design", packagePrice40: 14880 },
    ],
    courses: [
      pricedCourse("design-1", "Основы дизайна и графические редакторы", 7000, 5250, 4200, { lessonCount: 13, discountGroupId: "design-core" }),
      pricedCourse("design-2", "Графический дизайн (продвинутый)", 7000, 5250, 4200, { lessonCount: 10, discountGroupId: "design-core" }),
      pricedCourse("design-3", "UI Design", 12400, 9300, 7460, { lessonCount: 16, discountGroupId: "web-design" }),
      pricedCourse("design-4", "UX Design", 12400, 9300, 7440, { lessonCount: 14, discountGroupId: "web-design" }),
    ],
  },
  {
    id: "gamedev",
    title: "Game Development",
    description: "Выберите курсы по разработке игр.",
    discountGroups: [
      { id: "gamedev-core", title: "Game Development", packagePrice40: 15500 },
    ],
    courses: [
      pricedCourse("gamedev-1", "C# (базовый)", 7600, 5700, 4560, { lessonCount: 12, discountGroupId: "gamedev-core" }),
      pricedCourse("gamedev-2", "Unity 3D", 9000, 6750, 5400, { lessonCount: 14, discountGroupId: "gamedev-core" }),
      pricedCourse("gamedev-3", "Game Development (Game Design)", 9200, 6900, 5540, { lessonCount: 12, discountGroupId: "gamedev-core" }),
    ],
  },
  {
    id: "office",
    title: "Office",
    description: "Самостоятельный курс Microsoft Office.",
    discountsEnabled: false,
    courses: [pricedCourse("office-1", "Microsoft Office", 3000, undefined, undefined, { durationLabel: "24 занятия" })],
  },
  {
    id: "ai",
    title: "AI",
    description: "Курс AI Assisted Development.",
    discountsEnabled: false,
    courses: [pricedCourse("ai-1", "AI Assisted Development", 6000, null, null, { lessonCount: 8 })],
  },
  {
    id: "usergear",
    title: "Системное администрирование",
    description: "Курс Windows.",
    courses: [
      pricedCourse("usergear-1", "Windows", 5000, null, null, { lessonCount: 8 }),
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    description: "Курсы Linux и DevOps.",
    courses: [
      pricedCourse("devops-linux", "Системное администрирование Linux", 5500, null, null, { durationLabel: "33 часа" }),
      pricedCourse("devops-course", "DevOps", 23640, null, null, { durationLabel: "54 часа" }),
    ],
  },
  {
    id: "code",
    title: "Frontend",
    description: "Выберите курс от основ HTML и CSS до продвинутой Frontend-разработки.",
    discountGroups: [
      { id: "frontend-core", title: "Frontend", packagePrice40: 16920 },
    ],
    courses: [
      pricedCourse("code-1", "HTML CSS", 5500, 4125, 3300, { lessonCount: 10, discountGroupId: "frontend-core" }),
      pricedCourse("code-2", "JavaScript (базовый)", 4800, 3600, 2880, { lessonCount: 7, discountGroupId: "frontend-core" }),
      pricedCourse("code-3", "JavaScript (продвинутый)", 9200, 6900, 5520, { lessonCount: 10, discountGroupId: "frontend-core" }),
      pricedCourse("code-4", "Frontend Advanced", 8700, 6525, 5220, { lessonCount: 13, discountGroupId: "frontend-core" }),
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    description:
      "Data Science / Machine Learning — комплексная программа обучения, предназначенная для подготовки специалистов, способных решать задачи по сбору, обработке и анализу больших объёмов информации с использованием технологий Data Science и Machine Learning. Сегодня это направление востребовано из-за растущей необходимости извлекать полезную информацию из больших объёмов данных. Студенты получат представление о Big Data, исследовании предметных областей и применении методов машинного обучения для обработки и анализа данных.",
    introDescription:
      "Комплексная программа Data Science / Machine Learning готовит к задачам сбора, обработки и анализа больших объёмов информации. В ходе обучения студенты познакомятся с Big Data, исследованием предметных областей и применением методов машинного обучения.",
    discountGroups: [
      { id: "data-science-core", title: "Data Science" },
    ],
    courses: [
      pricedCourse("data-science-fundamentals", "Data Science / Machine Learning Fundamentals", 16680, undefined, undefined, { discountGroupId: "data-science-core" }),
      pricedCourse("data-science-python", "Python для Data Science", 13400, undefined, undefined, { discountGroupId: "data-science-core" }),
      pricedCourse("data-science-deep-learning", "Deep Learning", 11900, undefined, undefined, { discountGroupId: "data-science-core" }),
      pricedCourse("data-science-big-data", "Big Data", 12800, undefined, undefined, { discountGroupId: "data-science-core" }),
    ],
  },
];
export function getDirectionById(id) {
  return DIRECTIONS.find((direction) => direction.id === id) ?? null;
}

// Сумма всех курсов направления (без скидки)
export function getDirectionTotal(direction) {
  return direction.courses.reduce((sum, course) => sum + course.price, 0);
}
