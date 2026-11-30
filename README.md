# 30 Days to FormWell Abs — book landing page + admin

Next.js book site: a homepage (the 30 Days to FormWell Abs landing page) + a `/books` library page, with a small admin panel.
The layout and code style are the original Nexal design, re-coloured to navy / orange / white sampled from the ebook cover.
Data: **Prisma + SQLite** (`prisma/dev.db`). Cover images: **saved on local disk** (`./uploads`).

## Setup
```bash
npm install
cp .env.example .env      # then set ADMIN_PASSWORD and SESSION_SECRET
npm run setup             # creates the database + adds the first book
npm run dev               # http://localhost:3000
```
Production: `npm run build && npm start` (needs a server with a persistent disk — keep `prisma/dev.db` and `uploads/` backed up).
Serving over plain http (no SSL)? Add `COOKIE_SECURE="false"` to `.env` or login won't stick.

## Admin — `/admin`
Sign in with `ADMIN_PASSWORD`. Add a book (title, description, price, cover, **Selar link**), edit, publish/unpublish, delete.
- **Featured** book = the main book. Every button on the landing page opens its Selar link in a new tab.
- Every published book appears on `/books` (and the latest few on the homepage), each with its own price and a Buy button that opens its own Selar link.
- Price, cover and Selar link on the homepage always come from the featured book, so the admin controls them.

## Ebook page previews
Put real page crops in `public/previews/1.webp` … `5.webp` (exercise pages, routines, calendar, nutrition, tracker). Until then, numbered placeholders show.

## Copy notes
- Price is ₦7,500 everywhere (the copy doc mentions ₦6,500 once in the visual notes; treated as a typo).
- Confirm the Selar delivery wording (FAQ) and the 10–20 min session length against the final ebook.
