const inFlightRequests = new Map();
const recentKeys = new Map();
const KEY_LIFETIME_MS = 2 * 60 * 1000;

function getRequestBodySignature(body) {
  if (body === undefined || body === null) return "";
  if (typeof FormData !== "undefined" && body instanceof FormData) {
    const entries = Array.from(body.entries()).map(([name, value]) => {
      if (value && typeof value === "object" && "name" in value && "size" in value) {
        return [name, value.name, value.size, value.type, value.lastModified];
      }
      return [name, String(value)];
    });
    entries.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    return JSON.stringify(entries);
  }
  if (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) {
    return body.toString();
  }
  if (typeof body === "string") return body;
  try {
    return JSON.stringify(body);
  } catch (_) {
    return String(body);
  }
}

function getActionButton() {
  const active = document.activeElement;
  if (!active) return null;
  if (active.matches("button, input[type='submit'], input[type='button']")) return active;
  const form = active.closest && active.closest("form");
  return form ? form.querySelector("button[type='submit'], button:not([type]), input[type='submit']") : null;
}

function lockActionButton(button) {
  if (!button || button.disabled) return () => {};
  const originalText = button.textContent;
  button.disabled = true;
  if (button.textContent.trim()) button.textContent = "در حال پردازش...";
  return () => {
    if (!button.isConnected) return;
    button.disabled = false;
    button.textContent = originalText;
  };
}

export async function authFetch(input, init = {}) {
  const apiBaseUrl = String(
    window.APP_CONFIG?.apiBaseUrl || "http://127.0.0.1:8080"
  );
  const normalizedApiBaseUrl = apiBaseUrl.endsWith("/")
    ? apiBaseUrl.replace(/\/$/, "")
    : apiBaseUrl;
  const localApiOrigin = "http://127.0.0.1:8080";
  const requestInput = typeof input === "string" && input.startsWith(localApiOrigin)
    ? normalizedApiBaseUrl + input.slice(localApiOrigin.length)
    : input;
  const isRequest = typeof Request !== "undefined" && requestInput instanceof Request;
  const headers = new Headers(init.headers || (isRequest ? requestInput.headers : undefined));
  let token = localStorage.getItem("token");
  if (token) {
    try { token = JSON.parse(token); } catch (_) {}
    if (typeof token === "string" && token) headers.set("Authorization", `Bearer ${token}`);
  }

  const method = String(init.method || (isRequest ? requestInput.method : "GET")).toUpperCase();
  const url = typeof requestInput === "string" ? requestInput : requestInput.url;
  const body = init.body;
  const signature = JSON.stringify([method, url, getRequestBodySignature(body)]);
  const existing = inFlightRequests.get(signature);
  if (existing) return existing.then((response) => response.clone());

  const isSafeMethod = ["GET", "HEAD", "OPTIONS"].includes(method);
  if (!isSafeMethod) {
    let cached = recentKeys.get(signature);
    if (!cached || cached.expiresAt <= Date.now()) {
      const key = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
      cached = { key, expiresAt: Date.now() + KEY_LIFETIME_MS };
      recentKeys.set(signature, cached);
    }
    headers.set("Idempotency-Key", cached.key);
  }

  const releaseButton = lockActionButton(getActionButton());
  const request = fetch(requestInput, { ...init, method, headers })
    .finally(() => {
      releaseButton();
      inFlightRequests.delete(signature);
    });

  inFlightRequests.set(signature, request);
  return request.then((response) => response.clone());
}
