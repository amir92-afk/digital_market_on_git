const LEGACY_CART_KEY = "order";
const GUEST_CART_KEY = "order_guest";
const USER_CART_KEY_PREFIX = "order_user_";
let legacyMigrationChecked = false;

function readStoredUser() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user && typeof user === "object" && !Array.isArray(user) ? user : null;
  } catch {
    return null;
  }
}

function getAuthenticatedUserId() {
  if (!localStorage.getItem("token")) return null;
  const user = readStoredUser();
  if (!user || (typeof user.id !== "string" && typeof user.id !== "number")) return null;
  const userId = String(user.id).trim();
  return userId || null;
}

function getUserCartKey(userId) {
  return USER_CART_KEY_PREFIX + encodeURIComponent(String(userId));
}

function parseOrders(rawValue) {
  if (!rawValue) return [];
  try {
    const orders = JSON.parse(rawValue);
    return Array.isArray(orders)
      ? orders.filter((item) => item && typeof item === "object" && !Array.isArray(item))
      : [];
  } catch {
    return [];
  }
}

function normalizeQuantity(value) {
  const quantity = Number(value);
  return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 1;
}

function mergeOrderLists(primaryOrders, additionalOrders) {
  const merged = [];
  const indexesById = new Map();

  for (const item of [...primaryOrders, ...additionalOrders]) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const itemId = item.id === undefined || item.id === null ? null : String(item.id);
    const quantity = normalizeQuantity(item.quantity);

    if (itemId === null || !itemId.trim()) {
      merged.push({ ...item, quantity });
      continue;
    }

    const existingIndex = indexesById.get(itemId);
    if (existingIndex === undefined) {
      indexesById.set(itemId, merged.length);
      merged.push({ ...item, quantity });
      continue;
    }

    const existing = merged[existingIndex];
    const combinedQuantity = normalizeQuantity(existing.quantity) + quantity;
    merged[existingIndex] = { ...existing, ...item, quantity: combinedQuantity };
  }

  return merged;
}

function migrateLegacyCart() {
  if (legacyMigrationChecked) return;
  legacyMigrationChecked = true;
  const legacyValue = localStorage.getItem(LEGACY_CART_KEY);
  if (legacyValue === null) return;

  const userId = getAuthenticatedUserId();
  if (userId !== null) {
    const accountCartKey = getUserCartKey(userId);
    const currentOrders = parseOrders(localStorage.getItem(accountCartKey));
    const legacyOrders = parseOrders(legacyValue);
    const migratedOrders = mergeOrderLists(currentOrders, legacyOrders);
    if (migratedOrders.length > 0 || localStorage.getItem(accountCartKey) !== null) {
      localStorage.setItem(accountCartKey, JSON.stringify(migratedOrders));
    }
  }

  localStorage.removeItem(LEGACY_CART_KEY);
  localStorage.removeItem("total");
}

export function getCurrentCartStorageKey() {
  const userId = getAuthenticatedUserId();
  return userId === null ? GUEST_CART_KEY : getUserCartKey(userId);
}

export function readCart() {
  migrateLegacyCart();
  return parseOrders(localStorage.getItem(getCurrentCartStorageKey()));
}

export function writeCart(orders) {
  migrateLegacyCart();
  localStorage.setItem(
    getCurrentCartStorageKey(),
    JSON.stringify(Array.isArray(orders) ? orders : [])
  );
  window.dispatchEvent(new Event("cartUpdated"));
}

export function addCartItem(product) {
  if (!product || typeof product !== "object" || product.id === undefined || product.id === null) {
    return readCart();
  }

  const orders = readCart();
  const existingIndex = orders.findIndex((item) => String(item.id) === String(product.id));

  if (existingIndex >= 0) {
    const currentQuantity = normalizeQuantity(orders[existingIndex].quantity);
    orders[existingIndex] = {
      ...orders[existingIndex],
      ...product,
      quantity: Math.min(Number.MAX_SAFE_INTEGER, currentQuantity + 1),
    };
  } else {
    orders.push({ ...product, quantity: 1 });
  }

  writeCart(orders);
  return orders;
}

export function mergeGuestCartIntoCurrentUser() {
  migrateLegacyCart();
  const userId = getAuthenticatedUserId();
  if (userId === null) return readCart();

  const accountCartKey = getUserCartKey(userId);
  const accountOrders = parseOrders(localStorage.getItem(accountCartKey));
  const guestOrders = parseOrders(localStorage.getItem(GUEST_CART_KEY));
  if (guestOrders.length === 0) return accountOrders;

  const mergedOrders = mergeOrderLists(accountOrders, guestOrders);
  localStorage.setItem(accountCartKey, JSON.stringify(mergedOrders));
  localStorage.removeItem(GUEST_CART_KEY);
  window.dispatchEvent(new Event("cartUpdated"));
  return mergedOrders;
}

export function clearCart() {
  migrateLegacyCart();
  localStorage.removeItem(getCurrentCartStorageKey());
  localStorage.removeItem("total");
  window.dispatchEvent(new Event("cartUpdated"));
}

export function getCartQuantity() {
  return readCart().reduce((total, item) => total + normalizeQuantity(item && item.quantity), 0);
}
