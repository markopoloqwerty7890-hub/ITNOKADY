import nodemailer from "nodemailer";
import { formatMoney } from "./coursePricing";

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 80;
const PHONE_MAX_LENGTH = 40;
const COURSE_MAX_LENGTH = 4000;
const CURRENCY_MAX_LENGTH = 16;
const MIN_PHONE_DIGITS = 5;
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

function countDigits(value) {
  return (value.match(/\d/g) ?? []).length;
}

function getValidationMessage(payload) {
  if (typeof payload !== "object" || payload === null) return "Некорректные данные заявки.";
  const name = readText(payload.name, NAME_MAX_LENGTH);
  const phone = readText(payload.phone, PHONE_MAX_LENGTH);
  if (name.length < NAME_MIN_LENGTH) return "Укажите имя.";
  if (countDigits(phone) < MIN_PHONE_DIGITS) return "Укажите телефон.";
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
  const percent = typeof direction.discountPercent === "number" ? direction.discountPercent : 0;
  lines.push(`- ${title} (скидка ${percent}%)`);
  const courses = Array.isArray(direction.courses) ? direction.courses : [];
  courses.forEach((course) => appendCourse(lines, course, currency));
  const directionTotal = formatAmount(direction.total, currency);
  if (directionTotal) lines.push(`  Итог: ${directionTotal}`);
}

function appendCourse(lines, course, currency) {
  if (typeof course !== "object" || course === null) return;
  const title = readText(course.title, NAME_MAX_LENGTH);
  if (!title) return;
  const price = formatAmount(course.price, currency);
  lines.push(price ? `  • ${title} — ${price}` : `  • ${title}`);
}

function buildMessage(payload) {
  const name = readText(payload.name, NAME_MAX_LENGTH);
  const phone = readText(payload.phone, PHONE_MAX_LENGTH);
  const course = readText(payload.course, COURSE_MAX_LENGTH);
  const lines = ["Новая заявка с сайта IT Nokady", "", `Имя: ${name}`, `Телефон: ${phone}`];
  const hasDirections = Array.isArray(payload.directions) && payload.directions.length > 0;
  if (course && !hasDirections) lines.push(`Курс: ${course}`);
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
