# Venkat Thota — SAP Integration Engineer portfolio

This is the complete static website source as deployed on 26 December 2026, including all assets. No npm dependencies or build process are required.

## Run locally

1. Extract this ZIP.
2. Open a terminal inside the `Venkat_Thota_Portfolio` folder.
3. Run `python -m http.server 8000 --directory dist` (or `python3` if required).
4. Open http://localhost:8000 in a browser.

## Project structure

- `dist/index.html` — all portfolio sections and page markup
- `dist/style.css` — responsive design, violet theme, animations, typography and cards
- `dist/app.js` — navigation, project filtering and screenshot viewing, animation and email form
- `dist/email-config.js` — original EmailJS browser-public service/template configuration
- `dist/assets/` — résumé, photo, project screenshots, company logos, Inter font and SAP icon font with licenses
- `.openai/hosting.json` — existing ChatGPT Sites deployment manifest (not needed for other static hosting)

## Deploy to a static host

Use the contents of `dist/` as the public web root. No bundling is required. If using a Git deployment service, configure the output directory as `dist` and leave the build step empty.

## Contact email

The form uses the existing EmailJS notification and acknowledgment templates. The configuration is browser-public, as expected by EmailJS; do not add a private access token to client code. Update the allowed origins in the EmailJS account for any new deployment hostname. Real email delivery should be tested on the deployed domain. No test emails were sent during implementation.

## Privacy

The project screenshots and downloadable résumé contain personal details supplied by the portfolio owner. Review before publishing publicly.

## Source snapshot

Commit: 74fd71e7a159aebe5d20aeb293c53cb2c8a0aa30.
