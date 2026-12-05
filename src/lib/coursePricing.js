// ============================================================================
//  РАСЧЁТ СТОИМОСТИ И СКИДОК (чистые функции, без состояния)
//  Файл: src/lib/coursePricing.js
//
//  Здесь ничего менять не нужно. Проценты скидок и цены берутся из
//  src/constants/coursesCatalog.js.
//
//  Защита от повторного применения скидок:
//    • скидка считается ОДИН раз — от суммы без скидки (subtotal);
//    • выбирается ОДНА ставка (40% либо 25% либо 0%), ставки не складываются;
//    • один курс не может попасть в расчёт дважды (дубликаты отбрасываются);
//    • неизвестные курсы/модули (например, удалённые из каталога) игнорируются.
// ============================================================================
import { COURSES, DISCOUNT_RULES } from "../constants/coursesCatalog";

// Округление до копеек, чтобы не копились ошибки float
export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

// "12000" -> "12 000" (неразрывный пробел между разрядами)
export function formatMoney(value) {
  const rounded = roundMoney(value);
  const [int, frac] = String(rounded).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return frac ? `${grouped},${frac.padEnd(2, "0")}` : grouped;
}

// Оставляет только существующие модули курса, без повторов
export function normalizeModuleIds(course, moduleIds) {
  const valid = new Set(course.modules.map((m) => m.id));
  const seen = new Set();
  const result = [];
  for (const id of moduleIds ?? []) {
    if (valid.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

export function getSelectedTotal(course, moduleIds) {
  const selected = new Set(moduleIds);
  return roundMoney(
    course.modules.reduce((sum, m) => (selected.has(m.id) ? sum + m.price : sum), 0),
  );
}

/**
 * @param {Array<{courseId: string, moduleIds: string[]}>} items выбранные курсы
 * @returns {{
 *   lines: Array<{courseId:string,title:string,moduleIds:string[],moduleCount:number,subtotal:number}>,
 *   count: number,            // количество выбранных курсов
 *   subtotal: number,         // стоимость БЕЗ скидки
 *   percent: number,          // применённая скидка, %
 *   savings: number,          // экономия
 *   total: number,            // итого к оплате
 *   isFullPackage: boolean,   // выбраны ВСЕ курсы каталога
 *   tier: "none" | "multi" | "full",
 *   catalogSize: number
 * }}
 */
export function calculatePricing(items, courses = COURSES, rules = DISCOUNT_RULES) {
  const seen = new Set();
  const lines = [];

  for (const item of items ?? []) {
    if (!item || seen.has(item.courseId)) continue;
    const course = courses.find((c) => c.id === item.courseId);
    if (!course) continue;
    const moduleIds = normalizeModuleIds(course, item.moduleIds);
    if (moduleIds.length === 0) continue;
    seen.add(course.id);
    lines.push({
      courseId: course.id,
      title: course.title,
      moduleIds,
      moduleCount: moduleIds.length,
      subtotal: getSelectedTotal(course, moduleIds),
    });
  }

  const count = lines.length;
  const subtotal = roundMoney(lines.reduce((sum, l) => sum + l.subtotal, 0));
  const isFullPackage = count > 0 && count === courses.length;

  let tier = "none";
  let percent = 0;
  if (isFullPackage) {
    tier = "full";
    percent = rules.fullPackagePercent; // ЗАМЕНЯЕТ 25%, не суммируется
  } else if (count >= rules.minCoursesForDiscount) {
    tier = "multi";
    percent = rules.multiCoursePercent;
  }

  const savings = roundMoney((subtotal * percent) / 100);
  const total = roundMoney(subtotal - savings);

  return { lines, count, subtotal, percent, savings, total, isFullPackage, tier, catalogSize: courses.length };
}
