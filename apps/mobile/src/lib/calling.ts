/**
 * Native calling with the Twilio Voice React Native SDK. The SDK owns the system call UI:
 * CallKit on iOS (lock screen, Bluetooth, CarPlay, Recents) and ConnectionService on Android.
 * Incoming calls arrive as PushKit VoIP pushes (iOS) or FCM data messages (Android).
 */
import { Platform } from 'react-native';
import { Call, CallInvite, Voice } from '@twilio/voice-react-native-sdk';
import { api } from './api';
import { ANDROID_PUSH } from './config';

export const voice = new Voice();
let current: Call | null = null;
const callListeners = new Set<(c: Call | null) => void>();
export const onActiveCall = (fn: (c: Call | null) => void) => { callListeners.add(fn); fn(current); return () => { callListeners.delete(fn); }; };
const setCurrent = (c: Call | null) => { current = c; callListeners.forEach((fn) => fn(c)); };

const platform = Platform.OS === 'ios' ? 'ios' : 'android';
const token = async () => (await api<{ token: string }>(`/v1/telephony/token?platform=${platform}`)).token;

function track(call: Call) {
  setCurrent(call);
  call.on(Call.Event.Disconnected, () => setCurrent(null));
  call.on(Call.Event.ConnectFailure, () => setCurrent(null));
}

/** Must run at startup, before the UI, so incoming calls are handled even from a cold start. */
export function registerBackgroundHandlers() {
  voice.on(Voice.Event.CallInvite, (invite: CallInvite) => {
    invite.on(CallInvite.Event.Accepted, (call: Call) => track(call));
  });
}

/** Registers this device for incoming calls (needs APNs on iOS, Firebase on Android). */
export async function registerVoice() {
  if (Platform.OS === 'ios') await voice.initializePushRegistry();
  if (Platform.OS === 'android' && !ANDROID_PUSH) return false;
  await voice.register(await token());
  return true;
}

export async function unregisterVoice() {
  if (Platform.OS === 'android' && !ANDROID_PUSH) return;
  await voice.unregister(await token()).catch(() => undefined);
}

export async function startCall(to: string, displayName?: string) {
  const call = await voice.connect(await token(), { params: { To: to }, contactHandle: displayName ?? to, notificationDisplayName: displayName ?? to });
  track(call);
  return call;
}
