# YT-fix-screen-dpr worktree session

**Branch:** `fix/extension-physical-screen-height`  
**Vault:** [YouTube Downloader](file:///C:/Users/Augus/OneDrive/Documents/Obsidian%20Vault/Projects/YouTube%20Downloader.md) (full history)

## Done (5101af0 → now)

- **1.5.3:** `screen-resolution.js` — DPR-aware screen cap (`height × devicePixelRatio`, snap down), `/health` reconcile, quality labels (`video max` / `your screen` / `screen = video max`).
- **1.5.4:** Stop YouTube **content scripts** from `fetch`ing `http://127.0.0.1` (Chrome “Unsafe attempt to load URL” when SW is asleep after Reload). All app I/O goes through the MV3 service worker; direct fetch only in SW or `chrome-extension:` options page. `ytdlSendRuntimeMessage` retries up to 5× on “Receiving end does not exist”. `/health` for settings runs once per watch URL via `createKeyedOnce` (panel open reuses the same promise).

## Decisions

- Pre-existing bug: fallbacks in `api.js` predated 1.5.3; Reload + orphan content scripts exposed them.
- `ytdlHealthCheck` no longer falls back on arbitrary `ok: false` from SW (only `swUnavailable` + extension-page context).
- Failed `/health` on watch pages: silent; keep browser-derived `cachedScreenHeight`.

## Left off

- August: Reload **this worktree’s** unpacked **1.5.4** in Comet; confirm Errors panel quiet on YouTube and quality labels still correct on Helios (1440 cap).

## Verify

```text
node browser-extension/screen-resolution.test.js
node browser-extension/local-app-access.test.js
dotnet test src\YouTubeToMp3.Tests\YouTubeToMp3.Tests.csproj
```

Do not push. Do not edit `C:\Users\Augus\Projects\YouTube to MP3\browser-extension` (Comet’s live load path unless August repoints it).