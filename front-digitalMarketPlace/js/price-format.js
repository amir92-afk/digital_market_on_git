function normalizeNumericValue(value) {
  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[٬,]/g, "")
    .trim();
}

export function toPriceDigits(value) {
  return normalizeNumericValue(value).replace(/\D/g, "");
}

export function formatPrice(value) {
  const normalized = normalizeNumericValue(value);
  const amount = Number(normalized);
  if (!normalized || !Number.isFinite(amount)) return "نامشخص";
  return new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(amount) + " تومان";
}

export function formatPriceInput(input) {
  if (!input) return;

  const oldValue = input.value;
  const oldCursor = input.selectionStart ?? oldValue.length;
  const digitsBeforeCursor = toPriceDigits(oldValue.slice(0, oldCursor)).length;
  const digits = toPriceDigits(oldValue);
  const formatted = digits
    ? new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(Number(digits))
    : "";

  input.value = formatted;

  let nextCursor = 0;
  let countedDigits = 0;
  while (nextCursor < formatted.length && countedDigits < digitsBeforeCursor) {
    if (/[۰-۹0-9]/.test(formatted[nextCursor])) countedDigits += 1;
    nextCursor += 1;
  }

  input.setSelectionRange(nextCursor, nextCursor);
}
