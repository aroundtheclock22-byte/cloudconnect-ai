/**
 * Mobile API client. The refresh token lives in the Keychain/Keystore; the access token only in memory.
 * GET responses are cached for offline use and selected mutations are queued while offline.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { API_URL } from './config';
import { secureDelete, secureGet, secureSet } from './secure';

let access: string | null = null;
const listeners = new Set<() => void>();
/** Called when the session ends (sign-out, deletion, or a refresh token that no longer works). */
export const onSignedOut = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

export async function saveSession(s: { accessToken: string; refreshToken: string }) {
  access = s.accessToken;
  await secureSet('refreshToken', s.refreshToken);
}
export async function clearSession() {
  access = null;
  await secureDelete('refreshToken');
  const keys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith('cc:'));
  await AsyncStorage.multiRemove(keys);
  listeners.forEach((fn) => fn());
}

async function refresh(): Promise<boolean> {
  const rt = await secureGet('refreshToken');
  if (!rt) return false;
  try {
    const r = await fetch(`${API_URL}/v1/auth/refresh`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ refreshToken: rt }) });
    if (r.status === 401 || r.status === 403) { await clearSession(); return false; }
    if (!r.ok) return false;
    await saveSession(await r.json());
    return true;
  } catch {
    return false; // offline: keep the stored session
  }
}
/** True when a stored session exists (even if we are offline and could not refresh it yet). */
export async function restoreSession() {
  if (await refresh()) return true;
  return Boolean(await secureGet('refreshToken'));
}

export class ApiError extends Error { constructor(message: string, readonly status: number) { super(message); } }

const OUTBOX = 'cc:outbox';
export async function api<T = any>(path: string, opts: { method?: string; body?: unknown; offlineQueue?: boolean } = {}): Promise<T> {
  const method = opts.method ?? (opts.body ? 'POST' : 'GET');
  const online = (await NetInfo.fetch()).isConnected !== false;
  if (!online) {
    if (method === 'GET') { const c = await AsyncStorage.getItem(`cc:cache:${path}`); if (c) return JSON.parse(c); throw new Error('You are offline.'); }
    if (opts.offlineQueue) {
      const q = JSON.parse((await AsyncStorage.getItem(OUTBOX)) ?? '[]');
      q.push({ path, method, body: opts.body });
      await AsyncStorage.setItem(OUTBOX, JSON.stringify(q));
      return { queued: true } as T;
    }
    throw new Error('You are offline.');
  }
  if (!access && path !== '/v1/auth/login') await refresh();
  const go = () => fetch(`${API_URL}${path}`, {
    method,
    headers: { 'content-type': 'application/json', ...(access ? { authorization: `Bearer ${access}` } : {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  let r = await go();
  if (r.status === 401 && path !== '/v1/auth/login' && (await refresh())) r = await go();
  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    throw new ApiError(Array.isArray(err.message) ? err.message.join(', ') : err.message ?? `Request failed (${r.status})`, r.status);
  }
  const data = r.status === 204 ? undefined : await r.json();
  if (method === 'GET') AsyncStorage.setItem(`cc:cache:${path}`, JSON.stringify(data)).catch(() => undefined);
  return data as T;
}

/** Replays mutations queued while offline (e.g. a text written with no signal). */
export async function flushOutbox() {
  const q: { path: string; method: string; body: unknown }[] = JSON.parse((await AsyncStorage.getItem(OUTBOX)) ?? '[]');
  if (!q.length) return;
  const remaining: typeof q = [];
  for (const m of q) { try { await api(m.path, { method: m.method, body: m.body }); } catch { remaining.push(m); } }
  await AsyncStorage.setItem(OUTBOX, JSON.stringify(remaining));
}
NetInfo.addEventListener((s) => { if (s.isConnected) flushOutbox().catch(() => undefined); });

export async function signOut() {
  await api('/v1/auth/logout', { method: 'POST' }).catch(() => undefined);
  await clearSession();
}
