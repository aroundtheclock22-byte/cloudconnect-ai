import Constants from 'expo-constants';

const extra = (Constants.expoConfig?.extra ?? {}) as { apiUrl?: string; webUrl?: string; androidPush?: boolean };
export const API_URL = extra.apiUrl ?? 'https://api-production-f43f6.up.railway.app';
export const WEB_URL = extra.webUrl ?? 'https://web-production-0cf2f5.up.railway.app';
/** Android incoming-call/notification push needs Firebase (google-services.json) in the build. */
export const ANDROID_PUSH = Boolean(extra.androidPush);
