import nodemailer from "nodemailer";
import { formatMoney } from "./coursePricing";
import { getTurkmenPhoneError } from "./turkmen-phone";

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 80;
const PHONE_MAX_LENGTH = 40;
const COURSE_MAX_LENGTH = 4000;
const CURRENCY_MAX_LENGTH = 16;
const DEFAULT_SMTP_HOST = "smtp.yandex.ru";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_FROM_NAME = "IT Nokady";
const DEFAULT_RECIPIENTS = ["manager.itea@gmail.com", "iteahr.manager@gmail.com"];
const YANDEX_LOGIN_DOMAINS = ["yandex.ru", "yandex.com", "yandex.by", "yandex.kz", "yandex.uz", "ya.ru"];

function failure(statusCode, message) {
  return { ok: false, statusCode, message };
}

function success() {
  return { ok: true, statusCode: 200, message: "" };
}

function readText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function getValidationMessage(payload) {
  if (typeof payload !== "object" || payload === null) return "Некорректные данные заявки.";
  const name = readText(payload.name, NAME_MAX_LENGTH);
  const phone = readText(payload.phone, PHONE_MAX_LENGTH);
  if (name.length < NAME_MIN_LENGTH) return "Укажите имя.";
  const phoneError = getTurkmenPhoneError(phone);
  if (phoneError) return phoneError;
  return "";
}

function readRecipients() {
  const raw = process.env.MAIL_TO ?? "";
  const recipients = raw.split(",").map((item) => item.trim()).filter(Boolean);
  return recipients.length > 0 ? recipients : DEFAULT_RECIPIENTS;
}

function readSmtpLogin(email) {
  const atIndex = email.lastIndexOf("@");
  if (atIndex <= 0) return email;
  const domain = email.slice(atIndex + 1).toLowerCase();
  if (YANDEX_LOGIN_DOMAINS.includes(domain)) return email.slice(0, atIndex);
  return email;
}

function readMailSettings() {
  const port = Number(process.env.YANDEX_SMTP_PORT || DEFAULT_SMTP_PORT);
  const user = (process.env.YANDEX_USER ?? "").trim();
  return {
    user,
    login: readSmtpLogin(user),
    password: (process.env.YANDEX_APP_PASSWORD ?? "").replace(/\s/g, ""),
    host: (process.env.YANDEX_SMTP_HOST ?? "").trim() || DEFAULT_SMTP_HOST,
    port: Number.isFinite(port) ? port : DEFAULT_SMTP_PORT,
    fromName: (process.env.MAIL_FROM_NAME ?? "").trim() || DEFAULT_FROM_NAME,
    recipients: readRecipients(),
  };
}

function formatAmount(value, currency) {
  if (typeof value !== "number" || Number.isNaN(value)) return "";
  const label = readText(currency, CURRENCY_MAX_LENGTH);
  return label ? `${formatMoney(value)} ${label}` : formatMoney(value);
}

function appendTotals(lines, payload) {
  const total = formatAmount(payload.total, payload.currency);
  if (!total) return;
  lines.push("");
  if (typeof payload.coursesCount === "number") lines.push(`Курсов: ${payload.coursesCount}`);
  if (typeof payload.directionsCount === "number") lines.push(`Направлений: ${payload.directionsCount}`);
  const subtotal = formatAmount(payload.subtotal, payload.currency);
  const savings = formatAmount(payload.savings, payload.currency);
  if (subtotal) lines.push(`Без скидки: ${subtotal}`);
  if (savings) lines.push(`Скидка: ${savings}`);
  lines.push(`Итого: ${total}`);
}

function appendDirections(lines, payload) {
  if (!Array.isArray(payload.directions) || payload.directions.length === 0) return;
  lines.push("");
  lines.push("Направления:");
  payload.directions.forEach((direction) => appendDirection(lines, direction, payload.currency));
}

function appendDirection(lines, direction, currency) {
  if (typeof direction !== "object" || direction === null) return;
  const title = readText(direction.title, NAME_MAX_LENGTH) || "Направление";
  if (Array.isArray(direction.discountGroups)) {
    lines.push(`- ${title}`);
    direction.discountGroups.forEach((group) => {
      if (typeof group !== "object" || group === null) return;
      const groupTitle = readText(group.title, NAME_MAX_LENGTH) || title;
      const percent = typeof group.discountPercent === "number" ? group.discountPercent : 0;
      lines.push(`  ${groupTitle}: скидка ${percent}%`);
      const subtotal = formatAmount(group.subtotal, currency);
      const savings = formatAmount(group.savings, currency);
      const total = formatAmount(group.total, currency);
      if (subtotal) lines.push(`    Без скидки: ${subtotal}`);
      if (savings) lines.push(`    Экономия: ${savings}`);
      if (total) lines.push(`    Итого: ${total}`);
    });
  } else {
  const percent = typeof direction.discountPercent === "number" ? direction.discountPercent : 0;
  lines.push(`- ${title} (скидка ${percent}%)`);
  }
  const courses = Array.isArray(direction.courses) ? direction.courses : [];
  courses.forEach((course) => appendCourse(lines, course, currency));
  if (!Array.isArray(direction.discountGroups)) {
    const directionTotal = formatAmount(direction.total, currency);
    if (directionTotal) lines.push(`  Итог: ${directionTotal}`);
  }
}

function appendCourse(lines, course, currency) {
  if (typeof course !== "object" || course === null) return;
  const title = readText(course.title, NAME_MAX_LENGTH);
  if (!title) return;
  const price = formatAmount(course.price, currency);
  lines.push(price ? `  • ${title} — ${price}` : `  • ${title}`);
  const appliedPrice = formatAmount(course.appliedPrice, currency);
  if (appliedPrice && appliedPrice !== price) {
    lines.push(`    Цена с учётом скидки по таблице: ${appliedPrice}`);
  }
}

function buildMessage(payload) {
  const name = readText(payload.name, NAME_MAX_LENGTH);
  const phone = readText(payload.phone, PHONE_MAX_LENGTH);
  const course = readText(payload.course, COURSE_MAX_LENGTH);
  const coursePrice = formatAmount(payload.coursePrice, payload.currency || "ТМТ");
  const monthlyPayment = formatAmount(payload.monthlyPayment, payload.currency || "ТМТ");
  const duration = readText(payload.duration, 80);
  const lines = ["Новая заявка с сайта IT Nokady", "", `Имя: ${name}`, `Телефон: ${phone}`];
  const hasDirections = Array.isArray(payload.directions) && payload.directions.length > 0;
  if (course && !hasDirections) {
    const courseId = readText(payload.courseId, NAME_MAX_LENGTH);
    lines.push(`Курс: ${course}${courseId ? ` (ID: ${courseId})` : ""}`);
  }
  if (!hasDirections && coursePrice) lines.push(`Полная стоимость: ${coursePrice}`);
  if (!hasDirections && monthlyPayment) lines.push(`Оплата в месяц: ${monthlyPayment}`);
  if (!hasDirections && duration) lines.push(`Продолжительность: ${duration}`);
  appendTotals(lines, payload);
  appendDirections(lines, payload);
  const text = lines.join("\n");
  return {
    subject: `Новая заявка: ${name}`,
    text,
    html: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#111">${escapeHtml(text).replaceAll("\n", "<br>")}</div>`,
  };
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function deliverApplication(settings, payload) {
  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.port === DEFAULT_SMTP_PORT,
    auth: { user: settings.login, pass: settings.password },
  });
  const message = buildMessage(payload);
  const fromName = settings.fromName.replace(/["\r\n]/g, "");
  await transporter.sendMail({
    from: `"${fromName}" <${settings.user}>`,
    to: settings.recipients,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });
}

export async function sendApplicationEmail(payload) {
  const validationMessage = getValidationMessage(payload);
  if (validationMessage) return failure(400, validationMessage);
  const settings = readMailSettings();
  if (!settings.user || !settings.password) {
    return failure(500, "Почта не настроена: заполните YANDEX_USER и YANDEX_APP_PASSWORD в файле .env");
  }
  try {
    await deliverApplication(settings, payload);
    return success();
  } catch (error) {
    console.error("Application email failed", error);
    return failure(502, "Не удалось отправить письмо. Проверьте Яндекс Почту и пароль приложения в .env");
  }
}
