// ============================================================================
//  ХРАНИЛИЩЕ ВЫБРАННЫХ КУРСОВ (корзина)
//  Файл: src/lib/courseCartStore.js
//
//  Небольшое хранилище на уровне модуля (без React Context и без Provider).
//  Поэтому НЕ нужно оборачивать приложение в Provider и менять layout.jsx.
//
//  • Данные живут, пока открыта вкладка: переходы между страницами сайта
//    (Link / router.push) не сбрасывают выбор.
//  • Копия лежит в sessionStorage — выбор переживает обновление страницы (F5),
//    но очищается при закрытии вкладки ("в рамках текущего сеанса").
//  • Формат: [{ courseId: "python", moduleIds: ["python-1", "python-2"] }, ...]
//    Один курс может быть в списке только один раз.
// ============================================================================
import { getCourseById } from "../constants/coursesCatalog";
import { normalizeModuleIds } from "./coursePricing";

const STORAGE_KEY = "itnokady:course-cart:v1";
const EMPTY = Object.freeze([]);

let state = EMPTY;
let loaded = false;
const listeners = new Set();

// Приводим любые данные (в т.ч. из sessionStorage) к безопасному виду
function sanitize(raw) {
  if (!Array.isArray(raw)) return EMPTY;
  const seen = new Set();
  const result = [];
  for (const item of raw) {
    const course = item && getCourseById(item.courseId);
    if (!course || seen.has(course.id)) continue;
    const moduleIds = normalizeModuleIds(course, item.moduleIds);
    if (moduleIds.length === 0) continue;
    seen.add(course.id);
    result.push({ courseId: course.id, moduleIds });
  }
  return result.length ? result : EMPTY;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const text = window.sessionStorage.getItem(STORAGE_KEY);
    if (text) state = sanitize(JSON.parse(text));
  } catch {
    state = EMPTY;
  }
}

function commit(next) {
  state = next.length ? next : EMPTY;
  try {
    if (typeof window !== "undefined") {
      if (state.length) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      else window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* sessionStorage недоступен (приватный режим) — работаем только в памяти */
  }
  listeners.forEach((listener) => listener());
}

// ---- API для useSyncExternalStore ------------------------------------------
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
export function getSnapshot() {
  load();
  return state;
}
export function getServerSnapshot() {
  return EMPTY;
}

// ---- Действия ---------------------------------------------------------------

/** Добавить курс или заменить выбранные модули курса. Пустой выбор = удалить. */
export function setCourseModules(courseId, moduleIds) {
  load();
  const course = getCourseById(courseId);
  if (!course) return;
  const ids = normalizeModuleIds(course, moduleIds);
  const rest = state.filter((item) => item.courseId !== courseId);
  if (ids.length === 0) {
    if (rest.length !== state.length) commit(rest);
    return;
  }
  const exists = state.some((item) => item.courseId === courseId);
  commit(
    exists
      ? state.map((item) => (item.courseId === courseId ? { courseId, moduleIds: ids } : item))
      : [...state, { courseId, moduleIds: ids }],
  );
}

export function removeCourse(courseId) {
  load();
  if (state.some((item) => item.courseId === courseId)) {
    commit(state.filter((item) => item.courseId !== courseId));
  }
}

export function clearCart() {
  load();
  if (state.length) commit([]);
}
