# AI Web Scanner

A local accessibility auditing prototype that uses Playwright and axe-core to
find accessibility issues, generate suggested fixes, and let a developer review
the suggestions before applying them.

## Run locally

Use Node.js 24 and npm:

    npm ci
    npx playwright install chromium
    npm run dev

Open http://localhost:3000 and use the dashboard to scan a page you own or have
permission to audit. Gemini is optional; when configuring it, put the
server-side GEMINI_API_KEY in an untracked .env.local file. Without a key the
project uses heuristic fix suggestions.

A real scan is the default. If Chromium or navigation fails, the dashboard
reports a failure rather than making up audit results. Set SCAN_DEMO_MODE=true
in your local environment only to demonstrate synthetic findings; the dashboard
labels that mode explicitly.

## Verify

    npm test
    npm run build

The tests use a temporary JSON store rather than the checked-in demo database.
The prototype stores findings and screenshots locally and has no production
authentication or isolated network policy. Do not expose the scanner service
to the public internet or scan confidential pages; suggested fixes may send
page context to Gemini when enabled. Review suggested fixes manually.

Audit scores are a heuristic based on the automated findings, not a WCAG
compliance certification. Approving a suggested patch records a review decision
and makes code available to export. It does not modify the audited website or
confirm that an issue is fixed; apply and re-test patches separately.
