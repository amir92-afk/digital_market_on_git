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
export function renderPrice(container, value, extraClassNames = "") {
  if (!container) return null;

  container.classList.add("price-display");
  String(extraClassNames)
    .split(/\s+/)
    .filter(Boolean)
    .forEach((className) => container.classList.add(className));

  const formatted = formatPrice(value);
  const hasUnit = formatted.endsWith(" تومان");
  const numberText = hasUnit
    ? formatted.slice(0, -" تومان".length)
    : formatted;

  const valueElement = document.createElement("span");
  const unitElement = document.createElement("span");

  valueElement.className = "price-display-value";
  valueElement.textContent = numberText;
  unitElement.className = "price-display-unit";
  unitElement.textContent = hasUnit ? "تومان" : "";
  unitElement.hidden = !hasUnit;

  container.replaceChildren(valueElement, unitElement);
  container.setAttribute("aria-label", formatted);

  return container;
}

export function createPriceDisplay(value, extraClassNames = "") {
  const container = document.createElement("span");
  return renderPrice(container, value, extraClassNames);
}
