# RLyfe donor app (Flutter)

Android (API 24+) and iOS (15+) app for Rajagiri blood donors. Specs: NEX-41
`tech-plan` §1/§5, NEX-42 `backend-gap` §1 (API contract), NEX-43
`security-review`, NEX-40 `ux-flows`.

This is **M1, the foundation**: architecture, API client, storage, mock API,
CI and an empty 4-tab shell. Login UI and feature screens come in M2–M5.

## Toolchain

- **Flutter 3.47.2 (stable), Dart 3.13.2.** Pinned in `.fvmrc`; with
  [FVM](https://fvm.app) run `fvm use` in this folder. CI uses the same version.
- `pubspec.lock` is committed; CI runs `flutter pub get --enforce-lockfile`.
- Generated code (`*.g.dart`, `*.freezed.dart`) is committed. After changing
  models, providers or tables run:
  `dart run build_runner build -d` (CI fails if the output is stale).

## Flavors and configuration

| Flavor | Android app id | iOS bundle id | Default API base URL |
|---|---|---|---|
| dev | `in.rajagiri.rlyfe.dev` | `in.rajagiri.rlyfe.dev` | `http://10.0.2.2:5000/api` (host machine from the Android emulator) |
| staging | `in.rajagiri.rlyfe.stg` | `in.rajagiri.rlyfe.stg` | `https://staging-api.rlyfe.rajagiri.edu/api` (placeholder) |
| prod | `in.rajagiri.rlyfe` | `in.rajagiri.rlyfe` | `https://api.rlyfe.rajagiri.edu/api` (placeholder) |

Compile-time values (`--dart-define`):

| Key | Values | Default |
|---|---|---|
| `FLAVOR` | `dev`, `staging`, `prod` (must match `--flavor`) | `dev` |
| `API_MODE` | `mock` = JSON fixtures, `live` = real backend | `mock` |
| `API_BASE_URL` | overrides the flavor's default URL | — |

## Run

```sh
cd mobile
flutter pub get

# Mock API (no backend needed). Tap "Continue as demo donor (mock)".
flutter run --flavor dev --dart-define=FLAVOR=dev --dart-define=API_MODE=mock

# Against a local backend (Backend/ on port 5000)
flutter run --flavor dev --dart-define=FLAVOR=dev --dart-define=API_MODE=live

# Staging
flutter run --flavor staging --dart-define=FLAVOR=staging --dart-define=API_MODE=live
```

Tests and checks:

```sh
flutter analyze
flutter test
flutter build apk --debug --flavor dev --dart-define=FLAVOR=dev
flutter build ios --debug --simulator --flavor dev --dart-define=FLAVOR=dev
```

## Mock API

`API_MODE=mock` swaps Dio's HTTP adapter for `MockApiAdapter`
(`lib/core/network/mock_api_adapter.dart`), which serves the fixtures in
`assets/mock/`. Tests use the same fixtures. Covered: login, refresh,
logout, request list/detail with `my_state`, respond, cancel,
`/me/responses`, `/me/history`, `/me/certificates` and `/file`,
notification preferences and `/users/me`.

Scenarios built into the mock:

- Login: any `@rajagiri.edu` email with password `password`; anything else → 401 `INVALID_CREDENTIALS`.
- Requests: 101 can respond (201), 102 already responded (409 `ALREADY_RESPONDED`, cancel works),
  103 full (409 `REQUEST_FULL`), 104 cooldown (422 `NOT_ELIGIBLE_COOLDOWN`), others 404.
- Certificates: `don_12`, `rr_7` download a PDF; `don_15` → 404 `CERT_NOT_ISSUED`; other ids → 404.
- Refresh token `mock-refresh-revoked` → 401, which logs the user out and wipes local data.

Shapes not fixed by the contract are listed in `docs/api-assumptions.md`.
Repositories switch to the real backend with `API_MODE=live`; the UI does not change.

## Architecture

```
lib/
  core/
    config/     AppConfig (flavor, API_MODE, base URL)
    network/    Dio client, AuthInterceptor (single-flight refresh), ApiException, MockApiAdapter
    storage/    TokenStore (flutter_secure_storage), DbKeyStore (SQLCipher key)
    db/         drift AppDatabase on SQLCipher (cache tables with last_updated)
    session/    LocalDataWiper.wipeLocalData()
    router/     go_router with auth redirect + 4-tab StatefulShellRoute
    theme/      brand colours from the web app
  features/<auth|requests|responses|history|certificates|settings|profile>/
    data/ domain/ presentation/
```

- **State:** Riverpod + `riverpod_generator`. The plan says Riverpod 2, but
  `riverpod_generator` 2.x cannot resolve together with current
  `freezed`/`drift_dev` (source_gen conflict), so this uses **Riverpod 3**,
  the maintained successor with the same provider/notifier model.
- **Models:** `freezed` + `json_serializable`.
- **API client:** adds the bearer token. On 401, all waiting requests share one
  refresh, then each retries once. If the refresh is rejected, the app calls
  `wipeLocalData()` and signs out; a network error during refresh keeps the
  session. Errors become `ApiException{kind, statusCode, code, message}`, read
  from `{code, message}` or `{message}`. Headers: `X-Client: app`,
  `X-App-Version`, `X-Platform`. There is no HTTP logging interceptor, so no
  tokens or PII reach the logs.

## Security (security-review F4, F11, F14)

- Tokens only in `flutter_secure_storage`: iOS Keychain
  `first_unlock_this_device` (not synced, not in backups); Android
  Keystore-backed encrypted storage. Never in shared prefs, logs or crash keys;
  `AuthTokens.toString()` and `ApiException.toString()` are redacted.
- Offline cache: drift on **SQLCipher** (`hooks: user_defines: sqlite3: source: sqlcipher`
  in `pubspec.yaml`; the old `sqlcipher_flutter_libs` is end-of-life). 256-bit
  random key in secure storage; opening fails if SQLCipher is missing. Health
  and eligibility fields are stripped before caching.
- `wipeLocalData()` clears tokens, closes and deletes the cache, and deletes the
  key. Logout and revoked sessions use it today; account switch (M2) must call it too.
- Android: `allowBackup=false`, `fullBackupContent=false`, `dataExtractionRules`
  excluding everything; HTTPS only via `network_security_config`; only the dev
  flavor allows cleartext, and only to `localhost`, `127.0.0.1`, `10.0.2.2`.
  Release builds use R8 (`isMinifyEnabled`).
- iOS: default App Transport Security (HTTPS only). The iOS simulator cannot
  reach a plain-HTTP local backend in the dev flavor; use an HTTPS tunnel or
  the Android emulator.
- Deep links (M6) will only navigate (F14).

## CI

`.github/workflows/mobile.yml` runs on PRs that touch `mobile/**`. It checks
that generated code is current, then runs `flutter analyze`, `flutter test`, a
debug Android build and an unsigned iOS simulator build. Signed builds are a
later DevOps task.
