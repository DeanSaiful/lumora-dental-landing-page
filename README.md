# Lumora Dental website

Single-page site built with Next.js (Node.js). Design and content rules: DESIGN_SYSTEM.md and WEBSITE_STRUCTURE.md.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
npm test         # WhatsApp link tests
```

## Demo content

This is a portfolio demo. Lumora Dental is a fictional clinic: every name, address, phone number, qualification and review in `src/data/clinic.ts` is invented sample data, and the footer says so.

- Photographs are in `public/images/clinic` and `public/images/team`; `clinic.ts` picks which ones show and how they crop (`position`).
- The WhatsApp number is left unset on purpose, so the buttons open WhatsApp with the message ready and the visitor picks the contact. An invented number could belong to a real person. For a real clinic, set `whatsapp` to its number in international format (e.g. `601XXXXXXXXX`).
- Any value written as `[LIKE_THIS]` shows on the page as a dashed placeholder.

To turn it into a real clinic's site, replace all of `clinic.ts` with verified details, remove the demo line in `src/components/sections/Footer.tsx`, set `NEXT_PUBLIC_SITE_URL` to the live domain, and add Dentist structured data (JSON-LD).
