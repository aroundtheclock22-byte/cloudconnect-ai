# CloudConnect mobile (iOS & Android)

React Native with Expo SDK 58 (development builds — native modules are required).
Publishing steps, listing copy and privacy answers: [`docs/APP_STORE.md`](../../docs/APP_STORE.md).

| Capability | Implementation |
|---|---|
| Calls | `@twilio/voice-react-native-sdk` — CallKit on iOS, ConnectionService on Android, Opus + DTLS-SRTP |
| Incoming calls | PushKit VoIP push (iOS) / FCM (Android); voice token from `GET /v1/telephony/token?platform=ios|android` |
| Push notifications | `expo-notifications`; device token registered via `POST /v1/devices` |
| Offline | GET cache + text outbox in AsyncStorage, replayed on reconnect (`src/lib/api.ts`) |
| Secure storage | Refresh token in Keychain/Keystore (`expo-secure-store`); optional Face ID / fingerprint app lock |
| Account deletion | Settings → Delete account (`DELETE /v1/auth/me`) |
| Web preview | `*.web.ts(x)` stubs let the same screens run in a browser for store screenshots |

```bash
npm ci                                   # this app is not part of the pnpm workspace
npm run typecheck
npx expo prebuild --clean                # generates ios/ and android/ (git-ignored)
npx expo run:ios | npx expo run:android  # local dev build (Xcode / Android Studio)
npx eas-cli build -p ios --profile production
npx eas-cli build -p android --profile production
```

Configuration lives in `app.config.ts` (API/web URLs default to production; the `preview` EAS profile points at staging).
`google-services.json` is optional: without it the Android app works but incoming calls only ring while it is open.

`native-extensions/` holds Swift sources for a widget, Siri intents and a watchOS app, planned for a later release.
