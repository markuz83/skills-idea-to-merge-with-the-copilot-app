# Changelog

## v1.0.0 — Mona's Bookmark Manager

### Added

- Accepts URLs with or without `https://` and normalizes them before saving.
- Generates short base62 bookmark slugs with the `mona-` prefix.
- Persists bookmarks in `localStorage` under the `mona-bookmarks` key.
- Restores saved bookmarks after reloads and displays each URL with its slug.
- Supports copying slugs and clearing all saved bookmarks.
- Uses the existing Monaspace font system and a polished responsive layout.

### Reliability

- Validates stored bookmark data before rendering or saving.
- Recovers safely from empty, corrupted, legacy, and non-array storage values.
- Prevents native form submission from reloading the page.

### Verification

- Added unit tests for URL normalization, storage recovery, and bookmark formatting.
- Verified the static Astro production build.
