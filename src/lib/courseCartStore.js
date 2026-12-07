// ============================================================================
//  ХРАНИЛИЩЕ ВЫБРАННЫХ КУРСОВ (корзина)
//  Файл: src/lib/courseCartStore.js
//
//  Хранилище на уровне модуля (Provider и правки layout.jsx не нужны).
//  • Выбор не теряется при переходах между страницами сайта;
//  • копия в sessionStorage — выбор переживает F5, очищается при закрытии вкладки.
//  Формат: [{ directionId: "python", courseIds: ["python-1", "python-3"] }, ...]
// ============================================================================
import { getDirectionById } from "../constants/coursesCatalog";
import { normalizeCourseIds } from "./coursePricing";

// v2 — новая структура (направление → курсы). Старый ключ v1 игнорируется.
const STORAGE_KEY = "itnokady:course-cart:v2";
const EMPTY = Object.freeze([]);

let state = EMPTY;
let loaded = false;
const listeners = new Set();

function sanitize(raw) {
  if (!Array.isArray(raw)) return EMPTY;
  const seen = new Set();
  const result = [];
  for (const item of raw) {
    const direction = item && getDirectionById(item.directionId);
    if (!direction || seen.has(direction.id)) continue;
    const courseIds = normalizeCourseIds(direction, item.courseIds);
    if (courseIds.length === 0) continue;
    seen.add(direction.id);
    result.push({ directionId: direction.id, courseIds });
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
    /* sessionStorage недоступен — работаем в памяти */
  }
  listeners.forEach((listener) => listener());
}

// ---- для useSyncExternalStore ----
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

// ---- действия ----

/** Заменить выбранные курсы направления. Пустой список = убрать направление. */
export function setDirectionCourses(directionId, courseIds) {
  load();
  const direction = getDirectionById(directionId);
  if (!direction) return;
  const ids = normalizeCourseIds(direction, courseIds);
  const rest = state.filter((item) => item.directionId !== directionId);
  if (ids.length === 0) {
    if (rest.length !== state.length) commit(rest);
    return;
  }
  const exists = state.some((item) => item.directionId === directionId);
  commit(
    exists
      ? state.map((item) => (item.directionId === directionId ? { directionId, courseIds: ids } : item))
      : [...state, { directionId, courseIds: ids }],
  );
}

/** Выбрать/отменить один курс */
export function toggleCourse(directionId, courseId) {
  load();
  const current = state.find((item) => item.directionId === directionId)?.courseIds ?? [];
  setDirectionCourses(
    directionId,
    current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId],
  );
}

/** Удалить один курс из корзины */
export function removeCourse(directionId, courseId) {
  load();
  const current = state.find((item) => item.directionId === directionId)?.courseIds ?? [];
  setDirectionCourses(directionId, current.filter((id) => id !== courseId));
}

export function removeDirection(directionId) {
  setDirectionCourses(directionId, []);
}

export function clearCart() {
  load();
  if (state.length) commit([]);
}
