import { DIRECTIONS, DISCOUNT_RULES } from "../constants/coursesCatalog";

export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatMoney(value) {
  const rounded = roundMoney(value);
  const [int, frac] = String(rounded).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return frac ? `${grouped},${frac.padEnd(2, "0")}` : grouped;
}

export function normalizeCourseIds(direction, courseIds) {
  const wanted = new Set(courseIds ?? []);
  return direction.courses.filter((course) => wanted.has(course.id)).map((course) => course.id);
}

export function getDiscountTier(selectedCount, totalCount, rules = DISCOUNT_RULES) {
  if (selectedCount >= rules.minCoursesForDiscount && selectedCount === totalCount) {
    return { tier: "full", percent: rules.fullPercent };
  }
  if (selectedCount >= rules.minCoursesForDiscount) {
    return { tier: "partial", percent: rules.partialPercent };
  }
  return { tier: "none", percent: 0 };
}

function discountGroupId(course, direction) {
  return course.discountEligible === false
    ? `addon:${course.id}`
    : course.discountGroupId ?? direction.id;
}

function groupConfig(direction, id) {
  return direction.discountGroups?.find((group) => group.id === id) ?? null;
}

function discountedCoursePrice(course, percent) {
  if (percent === DISCOUNT_RULES.partialPercent && Number.isFinite(course.price25)) return course.price25;
  if (percent === DISCOUNT_RULES.fullPercent && Number.isFinite(course.price40)) return course.price40;
  return roundMoney(course.price * (1 - percent / 100));
}

function calculateComponent(direction, id, selectedCourses, allCourses, rules) {
  const addon = selectedCourses.every((course) => course.discountEligible === false);
  const courseGroup = selectedCourses[0]?.discountGroupId;
  const eligibleCourses = addon
    ? selectedCourses
    : allCourses.filter(
        (course) => course.discountEligible !== false && (course.discountGroupId ?? direction.id) === id,
      );
  const selectedCount = selectedCourses.length;
  const totalCourses = eligibleCourses.length;
  const { tier, percent } = addon || direction.discountsEnabled === false
    ? { tier: "none", percent: 0 }
    : getDiscountTier(selectedCount, totalCourses, rules);
  const subtotal = roundMoney(selectedCourses.reduce((sum, course) => sum + course.price, 0));
  const configuredGroup = groupConfig(direction, id);
  const rowDiscountTotal = roundMoney(
    selectedCourses.reduce((sum, course) => sum + (percent ? discountedCoursePrice(course, percent) : course.price), 0),
  );
  const total = roundMoney(
    percent === rules.fullPercent && configuredGroup?.packagePrice40 != null
      ? configuredGroup.packagePrice40
      : rowDiscountTotal,
  );
  const savings = roundMoney(subtotal - total);
  const title = addon
    ? selectedCourses[0]?.discountGroupTitle ?? "Отдельный курс без скидки"
    : configuredGroup?.title ?? direction.title;

  return {
    id,
    title,
    selectedCount,
    totalCourses,
    subtotal,
    percent,
    savings,
    total,
    tier,
    isFull: !addon && selectedCount > 0 && selectedCount === totalCourses && selectedCount >= rules.minCoursesForDiscount,
    isAddon: addon,
    courses: selectedCourses.map((course) => ({
      id: course.id,
      title: course.title,
      price: course.price,
      price25: course.price25,
      price40: course.price40,
      durationLabel: course.durationLabel,
      lessonCount: course.lessonCount,
      discountEligible: course.discountEligible !== false,
      discountGroupId: courseGroup ?? course.discountGroupId ?? id,
      appliedDiscountPercent: percent,
      appliedPrice: percent ? discountedCoursePrice(course, percent) : course.price,
    })),
  };
}

export function calculateDirectionPricing(direction, courseIds, rules = DISCOUNT_RULES) {
  const ids = normalizeCourseIds(direction, courseIds);
  const selected = new Set(ids);
  const allCourses = direction.courses ?? [];
  const courses = allCourses.filter((course) => selected.has(course.id));
  const eligibleCourses = allCourses.filter((course) => course.discountEligible !== false);
  const selectedEligibleCount = courses.filter((course) => course.discountEligible !== false).length;
  const totalEligibleCount = eligibleCourses.length;
  const idsByGroup = new Map();

  courses.forEach((course) => {
    const id = discountGroupId(course, direction);
    if (!idsByGroup.has(id)) idsByGroup.set(id, []);
    idsByGroup.get(id).push(course);
  });

  const components = [...idsByGroup.entries()].map(([id, selectedCourses]) =>
    calculateComponent(direction, id, selectedCourses, allCourses, rules),
  );
  const subtotal = roundMoney(components.reduce((sum, component) => sum + component.subtotal, 0));
  const savings = roundMoney(components.reduce((sum, component) => sum + component.savings, 0));
  const total = roundMoney(components.reduce((sum, component) => sum + component.total, 0));
  const percent = components.length === 1 ? components[0].percent : null;

  return {
    directionId: direction.id,
    title: direction.title,
    selectedCount: courses.length,
    totalCourseCount: allCourses.length,
    discountEligibleSelectedCount: selectedEligibleCount,
    totalDiscountCourses: totalEligibleCount,
    discountGroupCount: direction.discountGroups?.length ?? 1,
    discountsEnabled: direction.discountsEnabled !== false,
    courseIds: ids,
    courses: courses.map((course) => ({
      id: course.id,
      title: course.title,
      price: course.price,
      price25: course.price25,
      price40: course.price40,
      durationLabel: course.durationLabel,
      lessonCount: course.lessonCount,
      discountEligible: course.discountEligible !== false,
    })),
    components,
    subtotal,
    percent,
    savings,
    total,
    isFull:
      totalEligibleCount > 0 &&
      selectedEligibleCount === totalEligibleCount &&
      selectedEligibleCount >= rules.minCoursesForDiscount,
  };
}

export function calculatePricing(items, directions = DIRECTIONS, rules = DISCOUNT_RULES) {
  const seen = new Set();
  const groups = [];
  for (const item of items ?? []) {
    if (!item || seen.has(item.directionId)) continue;
    const direction = directions.find((candidate) => candidate.id === item.directionId);
    if (!direction || direction.pricingAvailable === false) continue;
    const group = calculateDirectionPricing(direction, item.courseIds, rules);
    if (group.selectedCount === 0) continue;
    seen.add(direction.id);
    groups.push(group);
  }
  const subtotal = roundMoney(groups.reduce((sum, group) => sum + group.subtotal, 0));
  const savings = roundMoney(groups.reduce((sum, group) => sum + group.savings, 0));
  return {
    groups,
    count: groups.reduce((sum, group) => sum + group.selectedCount, 0),
    directionCount: groups.length,
    subtotal,
    savings,
    total: roundMoney(subtotal - savings),
  };
}
