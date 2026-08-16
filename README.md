# MyAcademicApproach Request Logger

This Firefox extension logs the POST request body for requests sent to:

`https://myacademicapproach.com/student-portal/manual/update-student-record`

Files created:

- `manifest.json` — extension manifest (MV2)
- `background.js` — background script that listens with `webRequest.onBeforeRequest`

Load in Firefox (temporary) for testing:

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on**.
3. Select the `manifest.json` file from this folder (`/home/olive/projects/multichoice/manifest.json`).
4. Open the extension's background console by clicking **Inspect** next to the loaded extension in the page — logs appear there.

Notes and troubleshooting:

- The extension logs to the background page console (open via **Inspect** on the about:debugging page).
- Some request bodies may be unavailable depending on how the page sends them (e.g. certain fetch streams or non-decodable binary parts). The script attempts to decode `formData` and `raw` bodies.
- If you don't see logs, ensure the request is a POST to the exact path above and that the extension is loaded and enabled.

Security & privacy:

- This extension will capture request bodies sent to the listed URL. Use responsibly — these bodies may contain sensitive data.
