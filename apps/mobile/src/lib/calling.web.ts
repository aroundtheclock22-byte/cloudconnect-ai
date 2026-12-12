/** Web preview (store screenshots) only: calls are placed by the native Twilio SDK on iOS/Android. */
type Listener = (c: null) => void;
export function registerBackgroundHandlers() {}
export async function registerVoice() { return false; }
export async function unregisterVoice() {}
export async function startCall(_to: string, _name?: string) { return null; }
export const onActiveCall = (fn: Listener) => { fn(null); return () => undefined; };
