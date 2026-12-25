# Reusable Holiday Greeting Card (`/2027/`)

Self-contained seasonal greeting card page for **The CBC AI Tool** — zero backend, zero Firestore reads/writes, zero build step.

## Files
- `index.html` — Card layout & static Open Graph tags (used by WhatsApp link previews).
- `holiday-config.js` — **Edit this single file** to customize titles, emojis, presets, and particle colors.
- `style.css` — Responsive light/dark theme styling (synced with `cbc_theme_preference`).
- `app.js` — Safe URL parsing (`textContent` only), share link builder, WhatsApp/Web Share/Copy buttons, and lightweight canvas animation.
- `og-2027.jpg` — Static preview thumbnail for WhatsApp/Facebook/Telegram shares.

## How to Reuse for Another Holiday
1. Copy or rename this folder (e.g. `easter/`, `valentine/`, `independence/`).
2. Update `holiday-config.js` with the new holiday's ribbon, year, emojis, presets, and colors.
3. Update the static `<title>` and `<meta property="og:*">` tags in `index.html` and swap the OG image.
4. Point the **Announcement Bar** in `admin.html` to the new folder path.

## How to Delete Later
1. Turn off the **Announcement Bar** in `admin.html`.
2. Delete this folder:
   ```bash
   rm -rf 2027/
   ```
3. *(Optional)* Redirect `/2027/` to `/` in `_redirects` so late WhatsApp clicks still land on your homepage.
