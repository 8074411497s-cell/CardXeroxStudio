# Card Xerox Studio v5

ID-card / Aadhaar / PAN xerox sheet maker. Upload front + back, edit, arrange on A4, print or save PDF/PNG.

## Get the Windows EXE and Android APK (no PC setup needed)
1. Create a GitHub repo and upload everything in this folder (keep the `.github` folder).
2. Open the **Actions** tab. The workflows run automatically (or press *Run workflow*).
3. When finished, open the run and download:
   - **CardXeroxStudio-Windows** → installer + portable `.exe`
   - **CardXeroxStudio-Android** → `app-debug.apk` (allow "install unknown apps" on the phone)
4. Website: Settings → Pages → Source = **GitHub Actions**. The site is then live at `https://<user>.github.io/<repo>/`.

## Build locally (Windows)
`npm install` → `npm start` (test) → `npm run dist` (EXE in `dist/`).

## Notes
- Android app can't open a print dialog; use **PDF** (shared to your print app) or **PNG**.
- Test printing with your printer at 100% scale before shop use.
