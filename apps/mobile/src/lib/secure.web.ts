/** Web preview (store screenshots) only: the native build uses the Keychain/Keystore version. */
const mem = new Map<string, string>();
export const secureGet = async (k: string) => mem.get(k) ?? null;
export const secureSet = async (k: string, v: string) => { mem.set(k, v); };
export const secureDelete = async (k: string) => { mem.delete(k); };
