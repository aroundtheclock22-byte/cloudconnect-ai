/** Refresh token + small settings in the iOS Keychain / Android Keystore. */
import * as SecureStore from 'expo-secure-store';

const opts = { keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY };
export const secureGet = (k: string) => SecureStore.getItemAsync(k, opts);
export const secureSet = (k: string, v: string) => SecureStore.setItemAsync(k, v, opts);
export const secureDelete = (k: string) => SecureStore.deleteItemAsync(k, opts);
