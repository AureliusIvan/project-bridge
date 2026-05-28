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
| `cover/openclaw-agenthon.png` | OpenClaw Agenthon event cover | https://images.lumacdn.com/uploads/65/b9c3fbff-e4b9-44f9-a71f-7e9b2be82aff.png | Event asset (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon cover |
| `headshots/wheza.jpg` | Wheza (host) | https://images.lumacdn.com/avatars/tw/6d304e1b-b2d2-4d54-ba8f-91f0e675eaad.jpg | Event avatar (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon host |
| `headshots/aurelius-ivan-wijaya.jpg` | Aurelius Ivan Wijaya (host) | https://images.lumacdn.com/avatars/96/237d742e-79aa-490a-b2c1-757184500648.png | Event avatar (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon host |
| `headshots/roben-tambayong.jpg` | Roben Tambayong (host) | https://images.lumacdn.com/uploads/yu/00501dc5-48a2-4e74-8d79-2801e222d5a4.jpg | Event avatar (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon host |
| `headshots/annie-liao.jpg` | Annie Liao (host) | https://images.lumacdn.com/uploads/kb/b03d6251-57ba-420d-9dca-0f4e5e47c5be.jpg | Event avatar (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon host |
| `headshots/jonathan-kurniawan.jpg` | Jonathan Kurniawan (host) | https://images.lumacdn.com/avatars/gk/c3242427-bf47-4818-ae02-baa645c751f5 | Event avatar (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon host |
| `headshots/agnes-devita-widjaja.jpg` | Agnes Devita Widjaja (host) | https://images.lumacdn.com/avatars/dn/6164be0b-aec7-43af-8215-14714e266fba.jpg | Event avatar (OpenClaw Agenthon (luma.com/a8ynp66a)) | 2026-05-29 | OpenClaw Agenthon host |
