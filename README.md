# Vardhman Pharma website: unpaid design concept

A single-page website design for a pharma wholesaler, built as an **unpaid design concept** to practise React and layout. It is not an official site and it is not run by the business it is named after.

**All business details in this repository are sample values.** The licence number, GSTIN, phone, WhatsApp, email, address, owner name and all numbers (retailers, SKUs, year) are made-up placeholders, and the page marks them "sample". The list of company names is plain text with no logos and implies no affiliation with any company.

## What is on the page
Hero, a strip of sample figures, About, What We Stock, a sample company list, Licences and credentials (sample), and Contact (sample). A banner at the top says it is a design concept.

## Tech
From `package.json`: React 19, Vite, and Oxlint. Styling is plain CSS (`src/styles.css`, `src/index.css`).

## Run it
Needs Node.js 18 or later.

```bash
npm install
npm run dev      # development server
npm run lint     # Oxlint
npm run build    # output in dist/
npm run preview  # serve the built site
```

## What works and what does not
- Works: all sections, responsive layout, the sample-data labels.
- Not included: no backend, no forms that send anything, no tests, and no real content. The sample contact links are not clickable.

## How it was built
AI-assisted: I built this using Claude.

## What changed in this cleanup
Real business details that were in an earlier version were replaced with sample values, and manufacturer logos were replaced with plain text names, because there is no permission from the business owner to publish them.

## Note on git history
Earlier commits in this repository still contain the original business details and manufacturer logos. Replacing them in the current files does not remove them from history.
