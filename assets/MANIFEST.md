# Bridge Asset Manifest

Single source of truth for every image used in Bridge reports/decks. The
`bridge-report-imagery` skill reads and updates this file. **Never reference an
image in a `.md` build source that is not listed here.**

Paths are repo-root relative (e.g. `assets/cities/jakarta.jpg`) so they resolve
correctly for both `tools/pdf/build.mjs` and `tools/pdf/build-pwc.mjs`.

## Folders

| Folder | Use for |
|--------|---------|
| `assets/cover/` | Report/deck cover cutout photos (`--photo`) |
| `assets/cities/` | Jakarta / Yogyakarta / Bali section-opener heroes |
| `assets/community/` | Indonesian devs, meetups, Build Club / GDG events |
| `assets/sponsors/` | Logos (Cursor, Anthropic, GitHub, local AI cos) |
| `assets/headshots/` | Square portraits for `pwc:sidebar` leadership blocks |

## Registry

<!-- One row per asset. Keep alphabetical within folder. fetch_image.sh appends here. -->

| File | Subject | Source URL | License | Added | Used in |
|------|---------|------------|---------|-------|---------|
| `sponsors/openclaw.png` | OpenClaw logo | https://images.lumacdn.com/calendars/9k/5501eea1-5914-4a19-9658-305602cf7147.png | Event brand asset (luma.com/a8ynp66a) | 2026-05-29 | OpenClaw Agenthon — organizer |
| `sponsors/build-club.png` | Build Club logo | https://images.lumacdn.com/calendars/xv/cd043d3e-0ce7-490f-9970-f27a79399858 | Event brand asset (luma.com/a8ynp66a) | 2026-05-29 | OpenClaw Agenthon — host community |
| `sponsors/cursor.png` | Cursor logo | https://cursor.com/marketing-static/icon-512x512.png | Cursor brand asset (cursor.com) | 2026-05-29 | OpenClaw Agenthon — prize sponsor ($50 Cursor credit) |
