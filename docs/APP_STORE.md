# Publishing CloudConnect AI to the App Store and Google Play

Everything that can be prepared without the store accounts is in this repository. This guide has the
listing copy to paste, the privacy answers, the review notes, and the steps only the account owner can do.

## What is ready

| Item | Where |
|---|---|
| iOS + Android app (Expo SDK 58 / React Native 0.88), production API preset | `apps/mobile` |
| Store build settings (EAS): `production` builds an App Store IPA and a Play AAB, with build numbers that go up on their own | `apps/mobile/eas.json` |
| App config: bundle ID / package `ai.cloudconnect.app`, version 1.0.0, iPhone only, encryption export answer, privacy manifest, minimal Android permissions | `apps/mobile/app.config.ts` |
| App icon, Android adaptive + monochrome icon, splash, notification icon | `apps/mobile/assets/` |
| Play Store icon 512×512 and feature graphic 1024×500 | `apps/mobile/store/graphics/` |
| 5 App Store screenshots, 6.9" iPhone (1320×2868) | `apps/mobile/store/screenshots/app-store-6.9in/` |
| 5 Google Play phone screenshots (1080×1920) | `apps/mobile/store/screenshots/google-play-phone/` |
| Public Privacy Policy, Terms, Support and Delete-account pages | `/privacy`, `/terms`, `/support`, `/delete-account` on the web app |
| In-app account deletion (Settings → Delete account) + `DELETE /v1/auth/me` | required by Apple 5.1.1(v) and Google Play |
| Incoming-call push support in the API (`?platform=ios|android` on the voice token) | `TWILIO_PUSH_CREDENTIAL_IOS` / `_ANDROID` |
| CI that builds the Android release and the iOS app from a clean checkout | `.github/workflows/mobile.yml` |

The screenshots are the real app screens rendered with sample data (fictional names, 555 numbers).
To regenerate them after UI changes: see [Regenerating screenshots](#regenerating-screenshots).

## Public URLs for the listings

| | URL |
|---|---|
| Privacy policy | https://web-production-0cf2f5.up.railway.app/privacy |
| Terms of service | https://web-production-0cf2f5.up.railway.app/terms |
| Support | https://web-production-0cf2f5.up.railway.app/support |
| Account deletion (Google Play "Delete account URL") | https://web-production-0cf2f5.up.railway.app/delete-account |
| Marketing site | https://web-production-0cf2f5.up.railway.app |

If a custom domain is added to the Railway web service later, update these in both consoles.

---

## Listing copy

### Shared

- **App name:** CloudConnect AI
- **Category:** Business (secondary: Productivity)
- **Price:** Free (accounts are provided by the customer's organization; no in-app purchases)
- **Copyright (Apple):** 2026 *your full legal name* (personal account; change to G'SUP ENT LLC after the transfer)

### Apple App Store

**Subtitle** (30 max):
```
Business phone, texts & AI
```

**Promotional text** (170 max, can be changed without review):
```
Take your business number everywhere. Answer company calls on your iPhone, text customers, and read AI summaries of every voicemail.
```

**Description:**
```
CloudConnect AI puts your company phone system on your iPhone. Make and answer calls from your business number, text customers, check voicemail and look up colleagues and contacts — wherever you are.

CALLS FROM YOUR BUSINESS NUMBER
• Incoming calls ring on your iPhone with the native call screen, even when it's locked
• Call out from your company number, so your personal number stays private
• Mute, speaker and keypad during calls; works with Bluetooth headsets and car audio
• Recents with missed calls, contact names and AI call insights

BUSINESS TEXTING
• Two-way text messages from your business number
• Team chat with colleagues
• Clear delivery status, with the carrier's reason if a text fails

AI VOICEMAIL
• A short AI summary of every voicemail
• Play the message or call back with one tap

CONTACTS
• Your company directory and shared contacts in one place
• Search by name, company or number and tap to call

SECURE BY DESIGN
• Encrypted calls and data
• Sign-in kept in the iOS Keychain, with optional Face ID app lock
• Delete your account at any time from Settings

CloudConnect AI accounts are created by your organization's administrator. To get started, ask your administrator for an invitation.
```

**Keywords** (100 max, comma separated, no spaces needed):
```
business phone,voip,softphone,second line,call,sms,texting,voicemail,ai,pbx,work phone,office
```

**Support URL:** https://web-production-0cf2f5.up.railway.app/support
**Marketing URL:** https://web-production-0cf2f5.up.railway.app
**Privacy Policy URL:** https://web-production-0cf2f5.up.railway.app/privacy

**Age rating questionnaire:** answer *None* / *No* to every item (no violence, gambling, mature
content, no unrestricted web browser, no user-generated content shared publicly). Result: 4+.

**What's New (1.0.0):** `First release.`

### Google Play

**Title** (30 max): `CloudConnect AI`

**Short description** (80 max):
```
Your business phone number on Android: calls, texts and AI voicemail summaries.
```

**Full description:** use the App Store description above, replacing
"iPhone" with "Android phone", "iOS Keychain" with "Android Keystore", "Face ID" with "fingerprint or face unlock",
and leaving the rest as is.

**App category:** Business. **Tags:** Business communication, Productivity.
**Contact details:** support email gsup0208@gmail.com (also set as `SUPPORT_EMAIL`, step 1), website as above.

---

## Privacy answers

The app has no ads, no analytics SDK and no tracking. Data goes only to the CloudConnect API
(and Apple/Google push services). Payment processing happens on the web, not in the app.

### Apple: App Privacy ("nutrition label")

*Do you or your third-party partners collect data from this app?* **Yes.**
*Is any data used for tracking?* **No** (for every type below).

| Data type | Collected | Linked to user | Purpose |
|---|---|---|---|
| Contact Info → Name | Yes | Yes | App Functionality |
| Contact Info → Email Address | Yes | Yes | App Functionality |
| Contact Info → Phone Number | Yes | Yes | App Functionality |
| User Content → Emails or Text Messages | Yes | Yes | App Functionality |
| User Content → Audio Data (voicemail and call recordings, when the organization enables recording) | Yes | Yes | App Functionality |
| User Content → Other User Content (call history, AI transcripts and summaries) | Yes | Yes | App Functionality |
| Contacts | Yes | Yes | App Functionality |
| Identifiers → User ID | Yes | Yes | App Functionality |

Everything else (location, health, financial info, browsing, search history, purchases, usage data,
diagnostics, device ID, sensitive info): **Not collected.**

**Export compliance:** already answered in the build (`ITSAppUsesNonExemptEncryption = NO`): the app only uses
standard encryption (HTTPS/TLS, SRTP) provided by iOS and the Twilio SDK.

### Google Play: Data safety

- Does your app collect or share any of the required user data types? **Yes**
- Is all user data encrypted in transit? **Yes**
- Do you provide a way for users to request that their data is deleted? **Yes** — URL: `/delete-account` above
- Shared with third parties: **No** (transfers to service providers that process data for us do not count as sharing)

Collected (all **required**, **not ephemeral**, purpose **App functionality** and **Account management** for the account items):

| Category | Data type |
|---|---|
| Personal info | Name, Email address, User IDs, Phone number |
| Messages | SMS or MMS, Other in-app messages |
| Audio | Voice or sound recordings |
| Contacts | Contacts |
| App activity | Other user-generated content (call history, transcripts, AI summaries) |

Not collected: location, financial info, health, photos/videos, files, calendar, web history,
app info and performance, device or other IDs.

### Google Play: other App content declarations

| Declaration | Answer |
|---|---|
| Ads | No ads |
| App access | All or some functionality is restricted → add the reviewer account (step 6) |
| Content rating (IARC) | Category: *Utility, Productivity, Communication*. Users can communicate with each other: **Yes** (calls and texts to other users). Shares location: No. Digital purchases: No. Expected rating: Everyone / PEGI 3 |
| Target audience | 18 and over |
| News app | No |
| Government app | No |
| Financial features | None |
| Health | None |
| Foreground service permissions | `FOREGROUND_SERVICE_MICROPHONE` — *Ongoing call*: "Keeps the microphone available during an active voice call the user started or answered." Link a short screen recording of placing a call and locking the phone |
| Full-screen intent | Core functionality: **Calling** (shows the incoming-call screen) |

---

## Notes for App Review (both stores)

Paste this into *App Review Information → Notes* (Apple) and *App access → Instructions* (Google):

```
CloudConnect AI is a business phone system. Accounts are created by an organization's administrator,
so there is no sign-up in the app. Please use the demo account below.

1. Sign in with the demo account.
2. Recents, Messages, Voicemail and Contacts show the organization's data.
3. To place a call: Keypad → enter any US number → green call button. The call is made from the
   organization's business number over the internet (Twilio). The native call screen appears.
4. To receive a call: call the demo account's business number from another phone; it rings on the device.
5. Account deletion: gear icon (top right) → Delete account.

The app uses VoIP push (PushKit/CallKit) only to show incoming calls, and the microphone only during calls.
```

Demo account: the email/password from step 6. Apple also asks for a contact name, phone and email.

---

## Steps only Sulli can do

Do them in this order. The accounts are **personal** (in Sulli's own name) so they can be opened today;
the apps can be moved to G'SUP ENT LLC later (see [Moving to the LLC later](#moving-to-the-llc-later)).
Steps 2 and 3 need identity checks, so start them first.

### 1. Support email on the website (5 min)

Both stores require a support contact that is answered.

1. Railway → project **CloudConnect** → environment **production** → service **web** → **Variables**.
2. Add `SUPPORT_EMAIL` = `gsup0208@gmail.com` (chosen Dec 18 as the support inbox for customers and reviewers).
   Optional: `COMPANY_NAME` = your legal business name (shown on the Privacy and Terms pages).
3. Click **Deploy** to apply the staged change. Check https://web-production-0cf2f5.up.railway.app/support shows the email.

### 2. Apple Developer Program — Individual ($99/year)

1. On an iPhone, install the **Apple Developer** app, sign in with your Apple Account (two-factor must be on),
   then **Account → Enroll Now**. Enrolling in the app is the fastest route (it scans your ID).
   On a computer: https://developer.apple.com/programs/enroll.
2. Choose **Individual / Sole Proprietor**. Use your legal name exactly as on your ID — the App Store will show
   it as the seller under the app name.
3. Pay the $99. Approval is often the same day and at most about 2 days. You'll get a welcome email.

### 3. Google Play Console — Personal ($25 one time)

1. Go to https://play.google.com/console/signup with the Google account that should own the app.
2. Choose **Yourself** (personal account). Pay the $25 and complete identity verification (photo ID);
   this usually takes a few hours to 2 days. Google also verifies a contact phone number and email.
3. **Important:** personal accounts created after November 2023 must run a **closed test with at least 12
   testers who stay opted in for 14 days in a row** before Google lets you apply for production.
   Line up 12+ people with Android phones and Gmail addresses now (staff, friends, family) — this is the
   longest part of the Android launch, so start the closed test as soon as the first build exists (step 9).

### 4. Expo account and project link (10 min)

EAS (Expo's build service) builds and signs the apps in the cloud, so no Mac or Android Studio is needed.

```bash
cd apps/mobile
npm ci
npx eas-cli@latest login
npx eas-cli@latest init
```

`eas init` creates the project and prints a project ID. Send me the ID (it isn't secret) and I'll add it to
the app config, or set `EAS_PROJECT_ID` yourself in `eas.json` → `build.base.env`.

### 5. Push notifications for incoming calls

Without this, outgoing calls, texts and voicemail work, but incoming calls only ring while the app is open.

**iPhone (VoIP push certificate)**
1. https://developer.apple.com/account/resources/certificates → **+** → **VoIP Services Certificate** →
   App ID `ai.cloudconnect.app` → upload a CSR from Keychain Access → download the `.cer`.
2. Open it in Keychain Access, export the certificate + private key as a `.p12`.
3. Twilio Console → **Voice → Credentials → Push Credentials** → **Create** → type **VoIP Push Notification (APN)**,
   paste the certificate and the key (Twilio shows the `openssl` commands), leave *Sandbox* unchecked.
4. Copy the credential SID (`CR…`). Railway → production → **api** → Variables →
   `TWILIO_PUSH_CREDENTIAL_IOS` = that SID → **Deploy**.

**Android (Firebase Cloud Messaging)**
1. https://console.firebase.google.com → **Add project** → add an **Android app** with package `ai.cloudconnect.app`
   → download `google-services.json`.
2. Give it to the build as a secret file (never commit it):
   ```bash
   npx eas-cli@latest env:create --name GOOGLE_SERVICES_JSON --type file --value ./google-services.json --environment production --visibility secret
   ```
3. Firebase → Project settings → **Service accounts** → **Generate new private key** (JSON).
4. Twilio Console → Push Credentials → **Create** → type **FCM**, paste the JSON → copy the `CR…` SID.
5. Railway → production → **api** → `TWILIO_PUSH_CREDENTIAL_ANDROID` = that SID → **Deploy**.

### 6. Reviewer (demo) account

Production is invite-only, so create a login for the store reviewers:

1. Sign in to the web app as the owner → **Admin → Users → Invite user** (role *Employee*), e.g. `appreview@<your domain>`.
2. Assign it a phone number (or a shared number) so reviewers can place a call.
3. Sign in once and set a password. Put the email and password in both consoles' review sections.
   Calls reviewers make are billed to your Twilio account (normally a few cents).

### 7. Build

```bash
cd apps/mobile
npx eas-cli@latest build --platform ios --profile production
npx eas-cli@latest build --platform android --profile production
```

- iOS: when asked, sign in with your Apple Developer account and let EAS **create the distribution certificate,
  provisioning profile and push key**. Answer **yes** to registering the bundle ID.
- Android: let EAS **generate a new upload keystore**. EAS keeps it; download a backup from expo.dev → Credentials.
  Losing it means you can't ship updates.

### 8. App Store Connect

1. https://appstoreconnect.apple.com → **Apps → + → New App**: iOS, name *CloudConnect AI*, language English (U.S.),
   bundle ID `ai.cloudconnect.app`, SKU `cloudconnect-ios`.
2. Upload the build: `npx eas-cli@latest submit --platform ios --latest` (or download the `.ipa` and use Transporter).
3. Fill the listing from [Listing copy](#apple-app-store), upload the 5 images from `store/screenshots/app-store-6.9in/`.
4. **App Privacy:** enter the table in [Apple: App Privacy](#apple-app-privacy-nutrition-label). Privacy Policy URL as above.
5. **Pricing and Availability:** Free. Under availability, **remove China mainland** (Apple doesn't allow CallKit/VoIP apps there).
6. **App Review Information:** demo account + the notes above.
7. Select the build → **Add for Review** → **Submit**. Review typically takes 1–2 days.

### 9. Google Play Console

1. **Create app**: name *CloudConnect AI*, App, Free, accept the declarations.
2. **Store listing**: copy from [Google Play](#google-play); icon `store/graphics/play-icon-512.png`,
   feature graphic `store/graphics/play-feature-graphic-1024x500.png`, phone screenshots from `store/screenshots/google-play-phone/`.
3. **App content**: privacy policy URL, and every item in [Data safety](#google-play-data-safety) and
   [other declarations](#google-play-other-app-content-declarations).
4. **Testing → Internal testing → Create release**: upload the `.aab` from step 7 by hand
   (Google requires the first upload in the browser). Later builds: `npx eas-cli@latest submit --platform android --latest`.
5. Create a **Closed testing** track, add your 12+ testers' Gmail addresses, send them the opt-in link and ask them
   to install the app. Keep at least 12 opted in for 14 days in a row.
6. After 14 days: **Dashboard → Apply for production**, answer the short questionnaire about the test,
   then create a production release from the same build → **Send for review**.

The iPhone app doesn't have this wait: it can go live as soon as Apple approves it (usually 1–2 days).

---

## Moving to the LLC later

Once G'SUP ENT LLC has its D-U-N-S number (free from Dun & Bradstreet, about 5 business days):

- **Apple:** enroll a new *Organization* developer account for the LLC, then in App Store Connect use
  **App → App Information → Transfer App** from the personal account. Reviews, ratings and the bundle ID move with it.
- **Google Play:** create an *Organization* Play Console account for the LLC, then request an app transfer
  (Play Console Help → *Transfer apps to a different developer account*). Users keep the app and its updates.
- Update the copyright line and the `COMPANY_NAME` variable on the web service.

## Good to know

- **iPad:** the app is iPhone-only (`supportsTablet: false`), so no iPad screenshots are needed. It still runs on iPads in iPhone mode.
- **Versioning:** bump `version` in `app.config.ts` for each store release; build numbers are managed by EAS.
- **Widget / Watch / Siri extras:** the Swift sources in `apps/mobile/native-extensions/` aren't part of 1.0. They need
  extra App IDs, an App Group and (for CarPlay) an Apple entitlement request, so they're best added in a later version.
- **CarPlay:** calls already appear in CarPlay through CallKit. A dedicated CarPlay app needs Apple's approval of the
  CarPlay entitlement, which isn't required for this release.
- **iOS build patch:** `apps/mobile/patches/expo-modules-jsi+58.0.24.patch` fixes a Swift 6.2 compile error
  ("sending 'slot' risks causing data races") in Expo's `expo-modules-jsi` 58.0.24 on Xcode 26. It is applied
  automatically on `npm install` (patch-package). When you upgrade Expo, delete the patch if the new version builds without it.
- **CI:** the *Mobile builds* workflow compiles a Release Android bundle and an unsigned iOS simulator build on every
  change to `apps/mobile`, so build breakages show up before you spend an EAS build.

## Regenerating screenshots

```bash
cd apps/mobile
API_URL=http://localhost:8790 npx expo export -p web --output-dir dist   # web preview of the same screens
node store/tools/preview-server.js 8790 &                                # serves it with sample data
node store/tools/capture-screens.js                                      # raw screens → store/screenshots/raw
node store/tools/compose-screenshots.js                                  # framed store images
node store/tools/render-icons.js                                         # icons and feature graphic
```
