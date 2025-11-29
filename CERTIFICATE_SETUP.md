 # Certificate Download Feature - Setup Guide (Node.js Puppeteer)

## Overview
Certificate PDF generation and download is now implemented entirely in Node.js using an HTML/CSS template rendered to PDF with Puppeteer. The legacy Python/reportlab flow has been removed.

## Architecture

Client (React)
    ↓
    └─→ POST /api/certificate/generate (sends student/course data)

Backend (Express)
    ├─→ `server/Controller/certificate.controller.js` (validates input)
    ├─→ `server/utils/generateCertificate.js` (Puppeteer renderer)
    └─→ `server/templates/certificate.html` (HTML/CSS template)

The API returns a PDF directly as the HTTP response (Content-Type: application/pdf).

## Backend Setup

### 1. Install Node dependencies
From the `server/` folder run:

```powershell
cd server
npm install
```

Make sure `puppeteer` is installed (it is included in `server/package.json`). Puppeteer will download a compatible Chromium; on CI or some Docker images you may prefer to use a system Chrome/Chromium and set `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`.

### 2. Server files to review

**Key Files:**
- `server/utils/generateCertificate.js` - Node.js utility that loads the HTML template, injects data, and renders a PDF using Puppeteer.
- `server/templates/certificate.html` - The certificate layout in HTML + CSS (placeholders like `{{studentName}}`).
- `server/Controller/certificate.controller.js` - Express controller that validates input and returns the PDF response.
- `server/Routes/certificate.routes.js` - API endpoints for generation and download.

### 3. Start the server

```powershell
cd server
npm start
```

Server will run on `http://localhost:3000` by default (or `process.env.PORT`).

## API Endpoints

### 1. Generate Certificate (returns PDF)
POST `/api/certificate/generate`

Request body (JSON):

```json
{
  "studentName": "Samia Malik",
  "courseName": "Course Name",
  "completionDate": "8th November, 2025",
  "userId": "user-123",
  "issuer1_name": "Speaker Name",
  "issuer1_title": "Instructor",
  "issuer1_org": "Organization",
  "issuer2_name": "Dr. Rauful Alam",
  "issuer2_title": "Co-founder",
  "issuer2_org": "ResearchOrg"
}
```

Response: Binary PDF (Content-Type: application/pdf). The endpoint returns the PDF directly so the client can open or download it immediately.

### 2. (Optional) Download existing file
GET `/api/certificate/download/:fileName` — kept for legacy downloads if you still write files to `server/temp/`.

## Example Requests

Directly save the PDF using curl (example):

```bash
curl -X POST http://localhost:3000/api/certificate/generate \
  -H "Content-Type: application/json" \
  -d '{"studentName":"Test Student","courseName":"Test Course","completionDate":"28 November, 2025"}' \
  --output certificate.pdf
```

From Node (example using fetch):

```js
const res = await fetch('http://localhost:3000/api/certificate/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ studentName: 'A', courseName: 'B', completionDate: '2025-11-28' })
});
const buffer = await res.arrayBuffer();
// save buffer to file or send to client
```

## Security & Validation

- Basic input validation is implemented in `certificate.controller.js` (presence checks). For production, validate types, lengths and ensure values are sanitized.
- The template renderer performs simple HTML escaping for values to avoid injection into the template.
- Limit PDF generation rate to avoid abuse (add authentication and rate limiting behind the endpoint).
- When accepting HTML or rich content from users, sanitize with a robust library (e.g., `DOMPurify` in node contexts) before rendering.

## Deployment Notes

- Puppeteer downloads Chromium by default. In Docker/CI you may need additional packages (libnss, fonts, etc.). Consider using an official Puppeteer Docker image or install necessary OS deps.
- To avoid downloading Chromium in CI, set `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true` and use a system Chrome/Chromium with `puppeteer.launch({ executablePath: '/usr/bin/chromium-browser' })`.
- Ensure the Node process runs with `--no-sandbox` flags only if necessary; sandboxing is recommended when possible. In our code we pass `['--no-sandbox','--disable-setuid-sandbox']` for compatibility in many hosted environments.
- Persisting generated PDFs is optional — streaming the PDF works well and avoids temp files. If you persist files, clean them up periodically.

## File Structure (updated)

```
server/
├── templates/
│   └── certificate.html         # HTML + CSS template
├── utils/
│   └── generateCertificate.js   # Puppeteer renderer (returns Buffer)
├── Controller/
│   └── certificate.controller.js
├── Routes/
│   └── certificate.routes.js
└── index.js

client/
├── src/
│   └── pages/
│       └── Certificate/         # updated to call backend generate endpoint
└── .env
```

## Next Steps

1. Test the `/api/certificate/generate` endpoint locally and confirm the PDF looks correct.
2. Add authentication/rate limiting if the endpoint will be public.
3. (Optional) Add server-side caching for repeated requests (e.g., same user/session) to speed up frequently generated PDFs.

---

**Created:** November 28, 2025
**Status:** Migrated to Node.js/Puppeteer and ready for testing

