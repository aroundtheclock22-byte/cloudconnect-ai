import { Alert } from 'react-native';
import { startCall } from '../lib/calling';

/** Starts a call and explains failures (no microphone permission, no number on the account, offline…). */
export async function placeCall(to: string, name?: string) {
  if (!to) return;
  try { await startCall(to, name); }
  catch (e) { Alert.alert('Call failed', (e as Error).message || 'The call could not be started. Check your connection and microphone permission.'); }
}
