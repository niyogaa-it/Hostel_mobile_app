# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**RMH Connect** — a React Native Expo app (SDK 56, RN 0.85.3, React 19.2.3) for Rani Meyyammai Hostel. Students and parents/guardians log in with OTP via mobile number and access hostel services: leave applications, laundry, daily menu, emergency, water can, fee payments, notifications, and events.

## Commands

```bash
# Start dev server (requires Expo dev client on device)
npm start                 # expo start --dev-client

# Run on native platform (requires native build)
npm run android           # expo run:android
npm run ios               # expo run:ios

# Build with EAS
eas build --profile development
eas build --profile preview
eas build --profile production

# Submit to store
eas submit --platform ios

# Regenerate native projects after any dependency or app.json change
npx expo prebuild --clean
cd ios && pod install && cd ..
```

There is no test suite and no linter configured.

## Architecture

### Entry & Bootstrap

`index.js` → `App.js` → `navigations/MainStack.js`

`App.js` sets up push notification listeners and wraps the app in `AppContext.Provider`. On first render, `MainStack` starts at the `Empty` screen, which immediately calls `local_login()` from context to check for a stored token and redirect to `Home` (student), `Parents_home` (guardian), or `Welcome` (unauthenticated). There is no conditional stack — **all screens are registered unconditionally** in one flat `RootStack.Navigator`; access control is enforced by redirecting, not by withholding route registration.

### State Management

A custom context pattern lives in `context/createDataContext.js`: it takes a reducer, action creators, and initial state, then returns `{ Context, Provider }`. `context/AppContext.js` uses this factory. The `AppContext` currently only carries `cur_date` and exposes `local_login`. Most of the formerly-commented-out state (studentData, userType, etc.) is **no longer stored in context** — individual screens fetch and hold their own data locally with `useState`.

### API Layer

`mics/helpers.js` is the sole HTTP client — an Axios instance pointing to the production base URL:

```
https://api.ranimeyyammaihostel.org
```

A staging URL (`http://hostelapi.indusnettechnologies.com:8105`) is commented out. `helpers` wraps `get/post/put/delete` and injects the `auth-token` header from `expo-secure-store` on every call.

**Auth token** is stored with `SecureStore` (key: `token`); user type (student | parent) is stored separately (key: `user_type`).

Auth flow:
1. `Welcome` → user selects type → `Auth_component` POSTs to `/student/un/secure/login` or `/student/un/secure/guardian/login`
2. Server returns OTP → navigate to `Otp` screen
3. OTP verified via `/student/un/secure/verify` or `/student/un/secure/guardian/verify`
4. On success: token saved, navigate to `Home` or `Parents_home` via `StackActions.replace`

### Query Functions

`query/` folder contains thin async wrapper functions — one concern per file — that call `helpers.getMethod` or `helpers.postMethod` and return `res.data`. Screens call these directly inside `useEffect` / event handlers, no caching layer.

### Navigation

`navigations/RootNavigation.js` exports a `navigationRef` and helper functions (`navigate`, `navigateReplace`) for imperative navigation outside of React component scope — used by `AppContext` to redirect after token check.

### Screen Structure

`screens/routes/` — full screens  
`screens/components/` — shared UI pieces used across screens

Key shared components:
- `Header` — logo + hamburger menu (opens `drawermenu` for students, `Drawer_guardian` for parents) + notification bell with unread badge
- `Footer` — floating pill nav bar: Home / Subscription / Emergency
- `Sub_header` — titled back-navigation bar used within sub-screens
- `LoadingSrc` — full-screen loading indicator
- `Auth_component` — mobile number input + send-OTP logic, embedded in `Welcome`

`Components/` (capital C) at root contains `TextField` and `TextFieldNumeric` — simple reusable inputs; not widely used.

### Payment

- **Easebuzz** (active): `Subscription.js` calls `/admin/un/secure/easebuzz`, receives a pay token, and opens `https://testpay.easebuzz.in/pay/<token>` via `Linking.openURL`. Currently pointing at the **test** environment.
- **Razorpay** (inactive/removed): `Payment_Gateway.js` was not migrated — it was dead code (not wired into navigation).

### User Types & Conditional UI

- `user_type = "student"` → `Home` screen with student features
- `user_type = "parent"` → `Parents_home` screen (payment records, leave monitoring, profile)
- `Header` checks `getUserType()` on hamburger press to choose which drawer to open

## Key Conventions

- Screens fetch data inside `useEffect` (or `navigation.addListener('focus', ...)` for refresh on re-entry) and store results in local state. There is no global data store for fetched results.
- `moment` is used for date formatting throughout; `date-fns` is also present but used only in 2 screens.
- Brand color is `#601d6a` (purple). Background accent is `#f8dffd`.
- `Platform.OS` checks are done inline — no abstraction layer.
- Many screens have large commented-out blocks from earlier iterations; treat them as noise.

## New Architecture & Build Configuration

Both platforms run New Architecture:
- Android: `newArchEnabled=true` in `android/gradle.properties`
- iOS: always-on since RN 0.82+ (cannot be disabled)

**`compileSdkVersion` is managed via `app.json` plugin — do not edit `android/gradle.properties` manually.** The `expo-build-properties` plugin in `app.json` writes `compileSdkVersion=36`, `targetSdkVersion=36`, and `buildToolsVersion=36.0.0` into `android/gradle.properties` at every `expo prebuild`. Any manual edit to those values will be overwritten on the next prebuild.

`react-native-component-inview` (used in `Notification.js`) is a 2019 package that relies on the backward-compatibility bridge — if notification scroll tracking breaks on either platform, it will need to be replaced with a maintained alternative.

**Push tokens:** `getExpoPushTokenAsync` requires `{ projectId: Constants.expoConfig?.extra?.eas?.projectId }` in bare workflow — already set in `App.js`.

**Native rebuild required after any dependency or `app.json` change:**
```bash
npx expo prebuild --clean
cd ios && pod install && cd ..
```
`android/` and `ios/` are generated — do not commit them.

## Migration Notes (from `Hostel_mobile_app` SDK 49 → this project)

This project was created fresh with `create-expo-app` (SDK 56) and source code was migrated from the original `Hostel_mobile_app` project. Key decisions:

**Dead code not migrated:**
- `mics/firebase.js` — Firebase was initialized but never imported anywhere
- `mics/teacher_menu.js`, `mics/teacher_login_link.js` — leftovers from a prior school-management project
- `navigations/RootNavigationReplace.js` — unused duplicate of `RootNavigation.js`
- `screens/routes/Payment_Gateway.js` — Razorpay WebView, not wired into navigation

**Packages removed (were in old `package.json` but never imported):**
- `@react-navigation/bottom-tabs` — no bottom tab navigator used anywhere
- `firebase` — only referenced in the dead `firebase.js`
- `react-native-datepicker` — abandoned package (2019), was replaced by `react-native-modal-datetime-picker`
- `react-native-razorpay` — goes with the removed Payment_Gateway screen

**`compileSdkVersion` fix:** The original project had `compileSdkVersion=34` hardcoded in `android/gradle.properties`, which broke builds because `androidx.browser:browser:1.9.0` requires SDK 36. This is now permanently fixed via the `expo-build-properties` plugin in `app.json` — it will never regress on future prebuilds.

**Package version changes vs old project:**
- `@react-navigation/*` upgraded v6 → v7 (backward-compatible for this codebase's usage)
- `react-native-tab-view` v3 → v4 (`TabView`/`SceneMap` API unchanged)
- `react-native-confirmation-code-field` v7 → v9
- `yup` v0.32 → v1 (runtime API unchanged for `.object().shape()` usage)
- `react-native-modal-datetime-picker` v17 → v18
