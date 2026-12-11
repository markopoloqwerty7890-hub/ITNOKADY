const COUNTRY_CODE = "993";
const NATIONAL_LENGTH = 8;
const TRUNK_PREFIX = "8";
const MOBILE_PREFIXES = ["61", "62", "63", "64", "65", "71", "72"];
const CDMA_PREFIX = "6020";
const GEOGRAPHIC_FIRST_DIGITS = ["1", "2", "3", "4", "5"];
const EMPTY_PHONE_MESSAGE = "Укажите телефон.";
const INVALID_PHONE_MESSAGE = "Введите номер в формате +993 (63) 47-11-92.";

function readNationalDigits(value) {
  let digits = String(value ?? "").replace(/\D/g, "");
  if (digits.startsWith(COUNTRY_CODE)) digits = digits.slice(COUNTRY_CODE.length);
  else if (digits.startsWith(TRUNK_PREFIX)) digits = digits.slice(TRUNK_PREFIX.length);
  return digits.slice(0, NATIONAL_LENGTH);
}

function isAllowedNationalNumber(national) {
  if (national.length !== NATIONAL_LENGTH) return false;
  if (national.startsWith(CDMA_PREFIX)) return true;
  if (MOBILE_PREFIXES.includes(national.slice(0, 2))) return true;
  return GEOGRAPHIC_FIRST_DIGITS.includes(national[0]);
}

export function formatTurkmenPhone(value, previousValue = "") {
  let national = readNationalDigits(value);
  const previousNational = readNationalDigits(previousValue);
  const isDeleting = String(value).length < String(previousValue).length;
  if (isDeleting && national === previousNational && national.length > 0) national = national.slice(0, -1);
  if (!national) return "";
  const operatorCode = national.slice(0, 2);
  const firstPair = national.slice(2, 4);
  const secondPair = national.slice(4, 6);
  const thirdPair = national.slice(6, 8);
  let formatted = `+${COUNTRY_CODE} (${operatorCode}`;
  if (operatorCode.length === 2) formatted += ")";
  if (firstPair) formatted += ` ${firstPair}`;
  if (secondPair) formatted += `-${secondPair}`;
  if (thirdPair) formatted += `-${thirdPair}`;
  return formatted;
}

export function getTurkmenPhoneError(value, reportIncomplete = true) {
  const national = readNationalDigits(value);
  if (!national) return reportIncomplete ? EMPTY_PHONE_MESSAGE : "";
  if (isAllowedNationalNumber(national)) return "";
  if (!reportIncomplete && national.length < NATIONAL_LENGTH) return "";
  return INVALID_PHONE_MESSAGE;
}
