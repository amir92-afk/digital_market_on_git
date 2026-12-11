export async function authFetch(input, init = {}) {
  const headers = new Headers(init.headers || {});
  let token = localStorage.getItem("token");
  if (token) {
    try { token = JSON.parse(token); } catch (_) {}
    if (typeof token === "string" && token) headers.set("Authorization", `Bearer ${token}`);
  }
  return fetch(input, { ...init, headers });
}
