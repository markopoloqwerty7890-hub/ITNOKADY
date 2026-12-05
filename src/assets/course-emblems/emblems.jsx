// ============================================================================
//  РЕЕСТР SVG-ЭМБЛЕМ КУРСОВ  (единое место подключения)
//  Файл: src/assets/course-emblems/emblems.jsx
//
//  Эмблема показывается:
//    • крупно по центру на экране загрузки (после клика по иконке курса);
//    • (при желании) в других местах через <CourseEmblem courseId="python" />.
//
//  КАК ДОБАВИТЬ СВОЮ ЭМБЛЕМУ (2 способа):
//
//  СПОСОБ А — файл .svg (рекомендуется)
//    1. Положите файл в эту же папку, например:  python.svg
//    2. Раскомментируйте строку import в начале этого файла (см. ниже)
//    3. Впишите переменную в нужный курс:   python: pythonEmblem,
//
//  СПОСОБ Б — SVG-код прямо в файле
//    Впишите вместо null функцию:
//      python: (props) => (
//        <svg viewBox="0 0 100 100" {...props}> ...ваш SVG-код... </svg>
//      ),
//    (атрибуты в JSX пишутся camelCase: stroke-width → strokeWidth,
//     fill-rule → fillRule, class → className)
//
//  ПОКА эмблема = null, автоматически используется иконка курса с орбиты
//  (из src/constants/courses.js) — сайт работает сразу, ничего не ломается.
// ============================================================================

// import javaEmblem from "./java.svg"; // SVG-ЭМБЛЕМА JAVA — раскомментировать после добавления файла java.svg
// import pythonEmblem from "./python.svg"; // SVG-ЭМБЛЕМА PYTHON — раскомментировать после добавления файла python.svg
// import cppEmblem from "./cpp.svg"; // SVG-ЭМБЛЕМА C++ — раскомментировать после добавления файла cpp.svg
// import csharpEmblem from "./csharp.svg"; // SVG-ЭМБЛЕМА C# — раскомментировать после добавления файла csharp.svg
// import jsEmblem from "./js.svg"; // SVG-ЭМБЛЕМА JAVASCRIPT — раскомментировать после добавления файла js.svg
// import designEmblem from "./design.svg"; // SVG-ЭМБЛЕМА UI/UX DESIGN — раскомментировать после добавления файла design.svg
// import gamedevEmblem from "./gamedev.svg"; // SVG-ЭМБЛЕМА GAMEDEV — раскомментировать после добавления файла gamedev.svg
// import officeEmblem from "./office.svg"; // SVG-ЭМБЛЕМА OFFICE — раскомментировать после добавления файла office.svg
// import workerEmblem from "./worker.svg"; // SVG-ЭМБЛЕМА ПРОФЕССИИ — раскомментировать после добавления файла worker.svg
// import aiEmblem from "./ai.svg"; // SVG-ЭМБЛЕМА AI — раскомментировать после добавления файла ai.svg
// import usergearEmblem from "./usergear.svg"; // SVG-ЭМБЛЕМА ИНДИВИДУАЛЬНЫЙ ПОДХОД — раскомментировать после добавления файла usergear.svg
// import codeEmblem from "./code.svg"; // SVG-ЭМБЛЕМА FRONTEND — раскомментировать после добавления файла code.svg

// Ключ = id курса из src/constants/coursesCatalog.js
export const COURSE_EMBLEMS = {
  // SVG-ЭМБЛЕМА JAVA — ДОБАВИТЬ ЗДЕСЬ
  java: null,

  // SVG-ЭМБЛЕМА PYTHON — ДОБАВИТЬ ЗДЕСЬ
  python: null,

  // SVG-ЭМБЛЕМА C++ — ДОБАВИТЬ ЗДЕСЬ
  cpp: null,

  // SVG-ЭМБЛЕМА C# — ДОБАВИТЬ ЗДЕСЬ
  csharp: null,

  // SVG-ЭМБЛЕМА JAVASCRIPT — ДОБАВИТЬ ЗДЕСЬ
  js: null,

  // SVG-ЭМБЛЕМА UI/UX DESIGN — ДОБАВИТЬ ЗДЕСЬ
  design: null,

  // SVG-ЭМБЛЕМА GAMEDEV — ДОБАВИТЬ ЗДЕСЬ
  gamedev: null,

  // SVG-ЭМБЛЕМА OFFICE — ДОБАВИТЬ ЗДЕСЬ
  office: null,

  // SVG-ЭМБЛЕМА ПРОФЕССИИ — ДОБАВИТЬ ЗДЕСЬ
  worker: null,

  // SVG-ЭМБЛЕМА AI — ДОБАВИТЬ ЗДЕСЬ
  ai: null,

  // SVG-ЭМБЛЕМА ИНДИВИДУАЛЬНЫЙ ПОДХОД — ДОБАВИТЬ ЗДЕСЬ
  usergear: null,

  // SVG-ЭМБЛЕМА FRONTEND — ДОБАВИТЬ ЗДЕСЬ
  code: null,

};
