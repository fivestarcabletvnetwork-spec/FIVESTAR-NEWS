# Fivestar News — Android Release Build & Distribution Guide

This guide explains how to sign, build, verify, and distribute the production Android `.apk` (direct phone install) and `.aab` (Google Play Store) for **Fivestar News** (`com.fivestarnews.app`).

---

## 1. Generate Your Production Upload Keystore

Run this command once on your development machine (requires Java JDK 17+):

```bash
keytool -genkey -v \
  -keystore flutter_app/android/app/upload-keystore.jks \
  -storetype JKS \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias fivestar_upload
```

> **Important:** Back up `upload-keystore.jks` and its passwords in a secure password manager. Never commit `.jks` files or `key.properties` to Git (both are excluded in `.gitignore`).

---

## 2. Register Release SHA-1 / SHA-256 in Firebase (Required for Google Sign-In)

1. Extract your release keystore fingerprints:
   ```bash
   keytool -list -v -keystore flutter_app/android/app/upload-keystore.jks -alias fivestar_upload
   ```
2. Open the **Firebase Console** → Project `cybernetic-courier-b6t0w` → **Project Settings** → **Your apps** → Add Android App (`com.fivestarnews.app`).
3. Paste both the **SHA-1** and **SHA-256** fingerprints into the Android app configuration.
4. Download `google-services.json` and place it at:
   ```text
   flutter_app/android/app/google-services.json
   ```

---

## 3. Configure Local Gradle Signing (`key.properties`)

Copy the example template and enter your real passwords:

```bash
cp flutter_app/android/key.properties.example flutter_app/android/key.properties
```

Edit `flutter_app/android/key.properties`:

```properties
storePassword=YOUR_KEYSTORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=fivestar_upload
storeFile=upload-keystore.jks
```

`flutter_app/android/app/build.gradle` automatically loads `key.properties` (or CI environment variables `KEYSTORE_PATH`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`), enables R8 code & resource shrinking with `proguard-rules.pro`, and signs release builds with both v1 and v2 APK signature schemes.

---

## 4. Build Release Packages Locally

Run inside `flutter_app/`:

```bash
flutter pub get
```

### Option A: Universal Signed APK (Direct Android Phone Distribution)
```bash
flutter build apk --release
```
Output: `flutter_app/build/app/outputs/flutter-apk/app-release.apk`

### Option B: Smaller Per-ABI APKs (Recommended for Direct Web Downloads)
```bash
flutter build apk --release --split-per-abi
```
Outputs `app-arm64-v8a-release.apk` (modern Android phones) and `app-armeabi-v7a-release.apk`.

### Option C: Android App Bundle (Required for Google Play Store)
```bash
flutter build appbundle --release
```
Output: `flutter_app/build/app/outputs/bundle/release/app-release.aab`

---

## 5. Automated Signed Builds via GitHub Actions

If you do not have Flutter/Android Studio installed locally, push this repository to GitHub and add these **Repository Secrets** (`Settings → Secrets and variables → Actions`):

| Secret Name | Value |
| :--- | :--- |
| `ANDROID_KEYSTORE_BASE64` | Base64 output of `base64 -w 0 upload-keystore.jks` |
| `KEYSTORE_PASSWORD` | Your keystore password |
| `KEY_PASSWORD` | Your key password |
| `KEY_ALIAS` | `fivestar_upload` |
| `GOOGLE_SERVICES_JSON_BASE64` | Base64 output of `base64 -w 0 google-services.json` |

Then run **Actions → Build Fivestar News Android APK & AAB** to download both the signed `app-release.apk` and `app-release.aab` artifacts.

---

## 6. Verify Signature & Install on an Android Phone

Verify the release APK signature before distributing:

```bash
apksigner verify --verbose flutter_app/build/app/outputs/flutter-apk/app-release.apk
```

Install directly via USB debugging:

```bash
adb install -r flutter_app/build/app/outputs/flutter-apk/app-release.apk
```

Or transfer `app-release.apk` to your Android phone, tap the file, and enable **Install unknown apps** when prompted.

---

## 7. Sending Gujarat Breaking News Push Notifications (FCM)

The Flutter app automatically subscribes Android devices to Firebase Cloud Messaging topics:
- `breaking_gujarat` — All Gujarat breaking alerts (toggleable in **More → Breaking News Alerts**)
- `district_<districtId>` — District-specific alerts (e.g., `district_porbandar`, `district_dwarka`, `district_rajkot`), synced automatically when the user changes their district
- `lang_gu` / `lang_hi` / `lang_en` — Language preference topic

To send an instant alert from **Firebase Console → Messaging → New campaign → Firebase Notification messages**:
1. Enter the notification title and breaking headline.
2. Under **Target → Topic**, enter `breaking_gujarat` (or a district topic such as `district_porbandar`).
3. Under **Additional options → Custom data**, optionally add `articleId` (e.g. `porbandar-rain`) so tapping the notification opens that story directly inside the app.

