/**
 * Single integration seam. Every service goes through `mockResource` today;
 * to wire a real backend, swap the body of `request` for `fetch` and flip
 * VITE_USE_MOCKS=false. Nothing above the service layer needs to change.
 */

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

/** Simulate network latency so loading states are exercised. */
function delay<T>(value: T, ms = 350): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/** Return mock data, or fetch from the API when mocks are disabled. */
export async function mockResource<T>(path: string, mock: T): Promise<T> {
  if (USE_MOCKS) return delay(mock);
  return request<T>(path);
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}
