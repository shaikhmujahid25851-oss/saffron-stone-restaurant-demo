export type FieldErrors<T extends string = string> = Partial<Record<T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateName(value: string, label = "Full name") {
  const v = value.trim();
  if (!v) return `${label} is required.`;
  if (v.length < 2) return `${label} must be at least 2 characters.`;
  if (v.length > 80) return `${label} must be 80 characters or fewer.`;
  if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u.test(v)) return `${label} can only contain letters, spaces and . ' -`;
  return undefined;
}

export function validatePhone(value: string) {
  const v = value.trim();
  if (!v) return "Phone number is required.";
  if (!/^[+\d\s()-]+$/.test(v)) return "Phone number can only contain digits, spaces, + ( ) and -.";
  const digits = v.replace(/\D/g, "");
  const national = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  if (national.length !== 10) return "Enter a valid 10-digit Indian mobile number (e.g. 98765 43210).";
  if (!/^[6-9]/.test(national)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
  return undefined;
}

export function validateEmail(value: string, required = true) {
  const v = value.trim();
  if (!v) return required ? "Email address is required." : undefined;
  if (v.length > 120 || !EMAIL_RE.test(v)) return "Enter a valid email address (e.g. name@example.com).";
  return undefined;
}

export function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

export function addDaysISO(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

export function validateDate(value: string, { label = "Date", maxDays = 120 } = {}) {
  if (!value) return `${label} is required.`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return `Enter a valid ${label.toLowerCase()}.`;
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return `Enter a valid ${label.toLowerCase()}.`;
  if (value < todayISO()) return `${label} cannot be in the past.`;
  if (value > addDaysISO(maxDays)) return `Please choose a date within the next ${maxDays} days.`;
  return undefined;
}

export function validateRequiredText(value: string, label: string, min = 10, max = 1000) {
  const v = value.trim();
  if (!v) return `${label} is required.`;
  if (v.length < min) return `${label} must be at least ${min} characters.`;
  if (v.length > max) return `${label} must be ${max} characters or fewer.`;
  return undefined;
}

export function validateOptionalText(value: string, label: string, max = 500) {
  if (value.trim().length > max) return `${label} must be ${max} characters or fewer.`;
  return undefined;
}

export function hasErrors(errors: Record<string, string | undefined>) {
  return Object.values(errors).some(Boolean);
}
