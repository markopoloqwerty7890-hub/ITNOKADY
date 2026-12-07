// ============================================================================
//  РАСЧЁТ СТОИМОСТИ И СКИДОК — ОТДЕЛЬНО ПО КАЖДОМУ НАПРАВЛЕНИЮ
//  Файл: src/lib/coursePricing.js   (ничего менять не нужно)
//
//  Правила (проценты задаются в src/constants/coursesCatalog.js):
//    • скидка считается ВНУТРИ направления по числу выбранных в нём курсов;
//    • 1 курс → 0%; 2+ курса, но не все → 25%; все курсы направления → 40%;
//    • 40% ЗАМЕНЯЕТ 25%, ставки не складываются;
//    • общее количество курсов в корзине на скидку НЕ влияет;
//    • итог = сумма итогов направлений.
//  Защита от повторной скидки: скидка считается один раз, от суммы без скидки;
//  дубликаты курсов и неизвестные id игнорируются.
// ============================================================================
import { DIRECTIONS, DISCOUNT_RULES } from "../constants/coursesCatalog";

export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

// 12000 -> "12 000" (неразрывный пробел); 1234.5 -> "1 234,50"
export function formatMoney(value) {
  const rounded = roundMoney(value);
  const [int, frac] = String(rounded).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return frac ? `${grouped},${frac.padEnd(2, "0")}` : grouped;
}

// Оставляет только существующие курсы направления, без повторов, в порядке каталога
export function normalizeCourseIds(direction, courseIds) {
  const wanted = new Set(courseIds ?? []);
  return direction.courses.filter((c) => wanted.has(c.id)).map((c) => c.id);
}

/** Определяет ставку скидки для направления */
export function getDiscountTier(selectedCount, totalCount, rules = DISCOUNT_RULES) {
  if (selectedCount >= rules.minCoursesForDiscount && selectedCount === totalCount) {
    return { tier: "full", percent: rules.fullPercent };
  }
  if (selectedCount >= rules.minCoursesForDiscount) {
    return { tier: "partial", percent: rules.partialPercent };
  }
  return { tier: "none", percent: 0 };
}

/** Расчёт одного направления по списку выбранных id курсов */
export function calculateDirectionPricing(direction, courseIds, rules = DISCOUNT_RULES) {
  const ids = normalizeCourseIds(direction, courseIds);
  const selected = new Set(ids);
  const courses = direction.courses
    .filter((c) => selected.has(c.id))
    .map((c) => ({ id: c.id, title: c.title, price: c.price }));
  const subtotal = roundMoney(courses.reduce((sum, c) => sum + c.price, 0));
  const totalCourses = direction.courses.length;
  const { tier, percent } = getDiscountTier(courses.length, totalCourses, rules);
  const savings = roundMoney((subtotal * percent) / 100);
  const total = roundMoney(subtotal - savings);
  return {
    directionId: direction.id,
    title: direction.title,
    totalCourses,
    selectedCount: courses.length,
    courseIds: ids,
    courses,
    subtotal,
    percent,
    savings,
    total,
    tier,
    isFull: tier === "full",
  };
}

/**
 * @param {Array<{directionId: string, courseIds: string[]}>} items корзина
 * @returns {{
 *   groups: ReturnType<typeof calculateDirectionPricing>[], // только направления с выбранными курсами
 *   count: number,           // всего выбранных курсов
 *   directionCount: number,  // направлений в корзине
 *   subtotal: number,        // сумма БЕЗ скидок
 *   savings: number,         // сумма скидок (экономия)
 *   total: number            // итог к оплате
 * }}
 */
export function calculatePricing(items, directions = DIRECTIONS, rules = DISCOUNT_RULES) {
  const seen = new Set();
  const groups = [];
  for (const item of items ?? []) {
    if (!item || seen.has(item.directionId)) continue;
    const direction = directions.find((d) => d.id === item.directionId);
    if (!direction) continue;
    const group = calculateDirectionPricing(direction, item.courseIds, rules);
    if (group.selectedCount === 0) continue;
    seen.add(direction.id);
    groups.push(group);
  }
  const subtotal = roundMoney(groups.reduce((s, g) => s + g.subtotal, 0));
  const savings = roundMoney(groups.reduce((s, g) => s + g.savings, 0));
  return {
    groups,
    count: groups.reduce((s, g) => s + g.selectedCount, 0),
    directionCount: groups.length,
    subtotal,
    savings,
    total: roundMoney(subtotal - savings),
  };
}
