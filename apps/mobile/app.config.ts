import { existsSync } from 'fs';
import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * App Store / Google Play configuration.
 *
 * Environment (set in eas.json build profiles or the shell):
 *   API_URL / WEB_URL     — backend and web app (default: production on Railway)
 *   EAS_PROJECT_ID        — from `eas init` (also written to extra.eas.projectId)
 *   GOOGLE_SERVICES_JSON  — path to Firebase's google-services.json; enables Android incoming-call push.
 *   IOS_BUILD_NUMBER / ANDROID_VERSION_CODE — store build numbers for Codemagic builds (EAS manages its own).
 *                           On EAS, upload it as a file secret named GOOGLE_SERVICES_JSON.
 */
const API_URL = process.env.API_URL ?? 'https://api-production-f43f6.up.railway.app';
const WEB_URL = process.env.WEB_URL ?? 'https://web-production-0cf2f5.up.railway.app';
const googleServicesFile = process.env.GOOGLE_SERVICES_JSON ?? (existsSync('./google-services.json') ? './google-services.json' : undefined);
const MIC = 'CloudConnect uses the microphone so you can talk on calls.';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'CloudConnect AI',
  slug: 'cloudconnect-ai',
  owner: process.env.EAS_OWNER || undefined,
  scheme: 'cloudconnect',
  version: '1.0.0',
  runtimeVersion: { policy: 'appVersion' },
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  icon: './assets/icon.png',
  backgroundColor: '#ffffff',
  ios: {
    bundleIdentifier: 'ai.cloudconnect.app',
    buildNumber: process.env.IOS_BUILD_NUMBER || '1',
    supportsTablet: false,
    icon: './assets/icon.png',
    config: { usesNonExemptEncryption: false },
    infoPlist: {
      UIBackgroundModes: ['audio', 'voip', 'remote-notification'],
      NSMicrophoneUsageDescription: MIC,
      NSFaceIDUsageDescription: 'Use Face ID to unlock CloudConnect when you turn on app lock in Settings.',
      LSApplicationQueriesSchemes: ['tel'],
    },
    entitlements: { 'aps-environment': 'production' },
    privacyManifests: {
      NSPrivacyTracking: false,
      NSPrivacyTrackingDomains: [],
      NSPrivacyAccessedAPITypes: [
        { NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryUserDefaults', NSPrivacyAccessedAPITypeReasons: ['CA92.1'] },
        { NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryFileTimestamp', NSPrivacyAccessedAPITypeReasons: ['C617.1'] },
        { NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategorySystemBootTime', NSPrivacyAccessedAPITypeReasons: ['35F9.1'] },
      ],
    },
  },
  android: {
    package: 'ai.cloudconnect.app',
    versionCode: Number(process.env.ANDROID_VERSION_CODE) || 1,
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      monochromeImage: './assets/adaptive-icon-monochrome.png',
      backgroundColor: '#2550EB',
    },
    ...(googleServicesFile ? { googleServicesFile } : {}),
    permissions: ['com.google.android.gms.permission.AD_ID', 'RECORD_AUDIO', 'MODIFY_AUDIO_SETTINGS', 'BLUETOOTH_CONNECT', 'POST_NOTIFICATIONS', 'USE_BIOMETRIC', 'VIBRATE'],
    blockedPermissions: [
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.READ_PHONE_STATE',
      'android.permission.READ_CONTACTS',
      'android.permission.CALL_PHONE',
      'android.permission.CAMERA',
    ],
  },
  plugins: [
    ['@twilio/voice-react-native-sdk', { apsEnvironment: 'production', microphoneUsageDescription: MIC }],
    ['expo-splash-screen', { image: './assets/splash-icon.png', imageWidth: 200, resizeMode: 'contain', backgroundColor: '#ffffff', dark: { image: './assets/splash-icon.png', backgroundColor: '#0b1220' } }],
    ['expo-notifications', { icon: './assets/notification-icon.png', color: '#2550EB' }],
    ['expo-audio', { microphonePermission: MIC, recordAudioAndroid: false, enableBackgroundPlayback: false }],
    ['expo-local-authentication', { faceIDPermission: 'Use Face ID to unlock CloudConnect when you turn on app lock in Settings.' }],
    'expo-secure-store',
    'expo-web-browser',
    'expo-font',
  ],
  extra: {
    apiUrl: API_URL,
    webUrl: WEB_URL,
    androidPush: Boolean(googleServicesFile),
    eas: { projectId: process.env.EAS_PROJECT_ID || undefined },
  },
});
