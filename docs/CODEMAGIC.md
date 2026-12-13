# Building the store apps with Codemagic

`codemagic.yaml` (repository root) builds the CloudConnect AI phone app in Codemagic's cloud, so no Mac
or Android Studio is needed. It is an alternative to EAS (see [APP_STORE.md](APP_STORE.md)); the listing copy,
privacy answers, screenshots and review notes in APP_STORE.md apply either way.

| Workflow | What it makes | Where it goes |
|---|---|---|
| `ios-testflight` | Signed iPhone app (`.ipa`), on a Mac mini M2 | TestFlight (not submitted for review) |
| `android-play-internal` | Signed Android App Bundle (`.aab`) | Play Console **Internal testing**, as a draft |

Nothing in these workflows submits the app for public review. That stays a manual step in each console.

## 1. Add the app to Codemagic

The repository is public, so it can be added without connecting GitHub:

1. Codemagic → **Add application** → **Other** (Git repository URL).
2. URL: `https://github.com/aroundtheclock22-byte/cloudconnect-ai.git`, project type **React Native**.
3. Codemagic reads `codemagic.yaml` from the branch you pick when you start a build.

## 2. iPhone (after the Apple Developer membership is active)

1. **App Store Connect API key** — App Store Connect → **Users and Access → Integrations → App Store Connect API**
   → **Team Keys → +**, name `Codemagic`, access **App Manager**. Download the `.p8` (it can be downloaded only once)
   and note the **Issuer ID** and **Key ID**.
2. Codemagic → **Team settings → Team integrations → Developer Portal → Connect**. Name it exactly
   `CloudConnect ASC key`, paste the Issuer ID and Key ID, upload the `.p8`.
3. **App ID with push** — developer.apple.com → **Identifiers → +** → App ID `ai.cloudconnect.app`, tick
   **Push Notifications**. (Incoming calls use VoIP push, so the provisioning profile must include it.)
4. **Create the app** in App Store Connect: **Apps → + → New App**, iOS, name *CloudConnect AI*,
   bundle ID `ai.cloudconnect.app`, SKU `cloudconnect-ios`.
5. Optional: Codemagic → app → **Environment variables**, group `app_store`, variable `APP_STORE_APPLE_ID` =
   the app's numeric Apple ID (App Store Connect → App Information). Build numbers then continue from TestFlight;
   without it they follow Codemagic's build counter.
6. Start the **ios-testflight** workflow. Codemagic creates the distribution certificate and profile, builds,
   and uploads to TestFlight. Then finish the listing and submit in App Store Connect (APP_STORE.md step 8).

## 3. Android (after Google approves the developer identity and the app exists in Play Console)

1. **Upload keystore** — Codemagic → **Team settings → Code signing identities → Android keystores** → upload the
   upload keystore with reference name `cloudconnect_upload_key`. Keep a backup of the file and its passwords.
   (Google Play App Signing holds the real app key; a lost upload key can be reset through Play support.)
2. **Publishing access** — Google Cloud console → create a service account → **Keys → Add key → JSON**.
   Play Console → **Users and permissions → Invite new users** → the service account's email, with release permissions
   for CloudConnect AI.
3. Codemagic → app → **Environment variables**, group `google_play`:
   - `GCLOUD_SERVICE_ACCOUNT_CREDENTIALS` = the whole JSON file contents (mark **Secure**).
   - Optional `GOOGLE_SERVICES_JSON_B64` = `base64` of Firebase's `google-services.json` (Secure), for incoming-call push.
4. Start **android-play-internal**. Google requires the **first** bundle of a new app to be uploaded by hand:
   download the `.aab` artifact from the first build and upload it in Play Console → **Testing → Internal testing**.
   Later builds upload themselves.
5. New personal Play accounts need a **closed test with 12 testers for 14 days** before production (APP_STORE.md step 9).

## Notes

- Build numbers: `app.config.ts` reads `IOS_BUILD_NUMBER` / `ANDROID_VERSION_CODE`, which the workflows set.
  EAS builds ignore them and keep managing their own numbers.
- Codemagic's free personal plan includes 500 macOS M2 build minutes a month; one iOS build takes roughly 20–30.
