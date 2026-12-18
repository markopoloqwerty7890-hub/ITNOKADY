import { CURRENCY_LABEL } from "../constants/coursesCatalog";
import { formatMoney } from "./coursePricing";

export function buildEnrollSummaryText(pricing) {
  return pricing.groups
    .map((group) => {
      const names = group.courses
        .map((course) => {
          const duration = course.durationLabel ?? (course.lessonCount != null ? `${course.lessonCount} уроков` : null);
          return duration ? `${course.title} (${duration})` : course.title;
        })
        .join(", ");
      const discounts = group.components
        .filter((component) => !component.isAddon && component.percent > 0)
        .map((component) => `${component.title}: −${component.percent}%`);
      const nonDiscounted = group.components.filter((component) => component.isAddon).map((component) => `${component.title}: без скидки`);
      const details = [...discounts, ...nonDiscounted].join("; ");
      return `${group.title}: ${names}${details ? ` (${details})` : ""}`;
    })
    .join("; ");
}

export function buildEnrollPayload(pricing, contact = {}) {
  return {
    name: contact.name ?? "",
    phone: contact.phone ?? "",
    course: buildEnrollSummaryText(pricing),
    directions: pricing.groups.map((group) => ({
      id: group.directionId,
      title: group.title,
      selectedCount: group.selectedCount,
      totalCourses: group.totalCourseCount,
      discountEligibleSelectedCount: group.discountEligibleSelectedCount,
      totalDiscountCourses: group.totalDiscountCourses,
      discountPercent: group.percent ?? 0,
      subtotal: group.subtotal,
      savings: group.savings,
      total: group.total,
      discountGroups: group.components.map((component) => ({
        id: component.id,
        title: component.title,
        selectedCount: component.selectedCount,
        totalCourses: component.totalCourses,
        discountPercent: component.percent,
        subtotal: component.subtotal,
        savings: component.savings,
        total: component.total,
        isAddon: component.isAddon,
      })),
      courses: group.courses.map((course) => {
        const component = group.components.find((item) => item.courses.some((selected) => selected.id === course.id));
        const selectedCourse = component?.courses.find((selected) => selected.id === course.id);
        return {
          id: course.id,
          title: course.title,
          price: course.price,
          price25: course.price25,
          price40: course.price40,
          durationLabel: course.durationLabel,
          lessonCount: course.lessonCount,
          discountPercent: selectedCourse?.appliedDiscountPercent ?? 0,
          appliedPrice: selectedCourse?.appliedPrice ?? course.price,
          discountGroupId: course.discountGroupId ?? component?.id,
          discountEligible: course.discountEligible,
        };
      }),
    })),
    courses: pricing.groups.flatMap((group) =>
      group.courses.map((course) => ({
        id: course.id,
        title: course.title,
        directionId: group.directionId,
        direction: group.title,
        price: course.price,
        durationLabel: course.durationLabel,
        lessonCount: course.lessonCount,
        discountPercent: group.components.find((component) => component.courses.some((item) => item.id === course.id))?.percent ?? 0,
      })),
    ),
    coursesCount: pricing.count,
    directionsCount: pricing.directionCount,
    subtotal: pricing.subtotal,
    savings: pricing.savings,
    total: pricing.total,
    currency: CURRENCY_LABEL,
  };
}

export function formatTotalLine(pricing) {
  return `${formatMoney(pricing.total)} ${CURRENCY_LABEL}`;
}
