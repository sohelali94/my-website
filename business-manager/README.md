# Business Manager & AI Invoice Scanner

A responsive, bilingual (English/German) accounting application starter with a Node.js/Express backend, SQLite persistence, session-based authentication, invoice uploads, browser OCR, invoice verification, transaction tracking, product/supplier registers, PDF reports and JSON backups.

## Requirements

- Node.js 20 or newer and npm
- A modern browser
- HTTPS for camera access outside `localhost`
- Internet access for the CDN-hosted Tesseract.js, PDF.js, jsPDF and Google Fonts libraries (for offline deployment, download and self-host these dependencies)

## Install and run

```bash
cd business-manager
cp .env.example .env
# Edit .env and set SESSION_SECRET to a long random value
npm install
npm start
```

Open http://localhost:3000. Create an account with a password of at least 10 characters. The database is created automatically at `data/business.sqlite`; session data is stored in `data/sessions.sqlite`.

For development, use `npm run dev`.

## Main features

- Responsive dashboard with current-month revenue, expenses, purchases, net result, VAT and outstanding invoice totals.
- Login and registration; passwords are bcrypt-hashed. Session cookies are HTTP-only and same-site.
- Purchase, sales and receipt invoice records with original document upload (PDF/JPG/JPEG/PNG/WEBP, 15 MB maximum).
- Camera capture on supported devices; browser OCR in German and English using Tesseract.js.
- PDF text extraction using PDF.js; scanned PDF first-page OCR fallback.
- OCR suggestions populate an editable verification form. A user must explicitly save the verified invoice.
- German decimal conversion for common `1.234,56` formats; OCR fields remain editable and missing values are left blank.
- Invoice duplicate constraint by user/type/supplier/invoice number.
- Invoice line items, automatic purchase-product creation for manually entered line items, manual products and suppliers.
- Income/expense transactions, dashboard chart, invoice search/filter, PDF report, CSV invoice export and JSON backup/restore.

## Project structure

```text
business-manager/
├── assets/{images,logos,icons}/
├── css/{style.css,responsive.css}
├── js/{app.js,camera.js,ocr.js,invoice.js,accounting.js,database.js,reports.js}
├── server/{server.js,db.js}
├── uploads/{invoices,receipts,reports}/
├── data/                     # created at runtime; do not publish
├── index.html
├── manifest.json
├── package.json
└── README.md
```

## Logo and assets

Replace `assets/logos/logo.png` with your own PNG using the same filename. The logo is referenced from the HTML, so no JavaScript or CSS changes are needed. Put additional images and icons in their matching `assets` folders.

## Data, backup and restore

- SQLite and session database files are created in `data/` on first run.
- Invoice originals are stored in `uploads/invoices/` and are served only through an authenticated endpoint.
- Use Reports & backup → Download backup to export the current account's JSON data.
- Use Import backup to restore supported product, supplier and transaction data. This first version intentionally does not overwrite existing records.
- Back up both `data/` and `uploads/` regularly at the server level. Keep backups encrypted and access-restricted.

## Production deployment checklist

1. Set a unique, long random `SESSION_SECRET` and `NODE_ENV=production`.
2. Put the app behind a TLS/HTTPS reverse proxy; enable secure cookies.
3. Use a dedicated OS account, restrict filesystem permissions for `data/` and `uploads/`, and encrypt disks/backups.
4. Add automated off-site backups and test restore procedures.
5. Add CSRF tokens, login rate limiting, account recovery, email verification, audit logs, role/permission administration, malware scanning and retention policies before exposing the service publicly.
6. Configure a reverse proxy upload limit consistent with the 15 MB application limit.
7. For multi-company or high-volume production use, consider PostgreSQL and object storage with per-tenant access controls.

## Important accounting and OCR limitations

This is a functional starter, not certified tax/accounting software and not a substitute for a German tax adviser. OCR extraction uses heuristic labels and can miss fields, VAT breakdowns, supplier addresses and individual product rows on varied layouts. The user must verify every amount and line item. The UI provides manual line-item entry; it does not yet reliably auto-segment every invoice row. The current backup importer is additive and imports product, supplier and transaction rows; it does not recreate invoice files or invoice records. The dashboard is a simple cash/recording summary, not a complete double-entry ledger. It does not claim GoBD compliance, DATEV integration, e-invoicing (XRechnung/ZUGFeRD) validation or legally sufficient archival.

## Browser libraries

The page loads Tesseract.js, PDF.js, jsPDF and jsPDF-AutoTable from public CDNs. Pin and self-host audited versions for a controlled production environment. OCR quality depends on scan quality and the available German language model.
