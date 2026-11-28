# PITBULL Fitness Club — Cinematic Marketing Site

Public-facing Next.js 15 / React 19 website for PITBULL Fitness Club, Utawala. The site is a premium, animated marketing experience with database-backed enquiries, validated forms, Google Maps directions and WhatsApp deep links.

## Requirements

- Node.js 20.9+
- PostgreSQL 14+ for enquiry persistence
- npm

## Local setup

1. Install dependencies: `npm install`
2. Copy the environment template: `cp .env.example .env`
3. Set `DATABASE_URL` to your PostgreSQL connection string.
4. Apply the schema: `npm run db:deploy` (or `npm run db:migrate` during development).
5. Generate Prisma Client: `npm run db:generate`
6. Start the development server: `npm run dev`
7. Open `http://localhost:3000`

Production build and run:

```bash
npm run build
npm start
```

Quality checks:

```bash
npm run lint
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical deployed origin so metadata, Open Graph URLs, robots.txt and sitemap.xml use the correct domain.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic homepage with ten content sections |
| `/about` | Brand story and verified public information |
| `/services` | Training and club service enquiries |
| `/training` | Training approaches and timetable preview |
| `/why-pitbull` | Reasons to choose the club, without invented statistics |
| `/gallery` | Reference-image gallery with keyboard-accessible lightbox |
| `/testimonials` | Public feedback summaries and permission-based placeholder |
| `/membership` | Membership enquiry flow without invented prices |
| `/schedule` | Weekly schedule tabs with honest empty state |
| `/location` | Map, Plus Code and directions |
| `/contact` | Contact details, map and validated enquiry form |
| `/privacy` | Privacy and data-use note for enquiries |
| `/api/inquiries` | POST endpoint that saves validated enquiries with Prisma |
| `/sitemap.xml`, `/robots.txt` | Search-engine discovery |

## Architecture

- `app/` — App Router pages, root layout, metadata, global styles, SEO routes and API handler
- `components/layout/` — sticky header, full-screen mobile menu, footer, WhatsApp float and site shell
- `components/animation/` — GSAP provider, scroll reveals, parallax image and page transition
- `components/sections/` — homepage sections and reusable final CTA
- `components/ui/` — buttons, headings, page hero, gallery, lightbox, map, schedule tabs and enquiry form
- `lib/constants.ts` — verified contact details, Plus Code and official links
- `lib/site-data.ts` — centrally managed copy, reference imagery, programmes and empty timetable data
- `lib/validation.ts` — shared Zod enquiry schema
- `lib/metadata.ts` — reusable per-page SEO metadata
- `lib/prisma.ts` — Prisma client singleton
- `prisma/schema.prisma` — PostgreSQL data model
- `prisma/migrations/` — versioned SQL migration

## Animation and accessibility

- GSAP and ScrollTrigger power the staged hero, reveals, parallax and page transitions.
- `MotionProvider` registers plugins once, refreshes ScrollTrigger and cleans up animations on unmount.
- All animation entry points respect `prefers-reduced-motion: reduce`.
- The site includes a skip link, labelled controls, keyboard-operable gallery/lightbox, focus-visible styles and responsive layouts.

## Enquiries

The enquiry form validates in the browser and again on the server with Zod. Successful submissions are written to the existing `ContactInquiry` table via `POST /api/inquiries`. If the database is unreachable, the endpoint returns `202` with `persisted: false` and an honest WhatsApp/call fallback message instead of pretending the enquiry was saved.

## Content policy

Only verified public details are published:

- PITBULL Gym Utawala
- `PX3M+JMQ, Utawala, Nairobi, Kenya`
- `+254 701 001368`
- `+254 728 677784`
- `https://wa.me/254701001368`

Photography is atmospheric reference imagery from Unsplash and is clearly labelled as temporary while owner-approved PITBULL photographs are prepared. No prices, opening hours, trainer names, timetable entries, testimonials, facilities, social accounts or performance statistics have been invented. Empty or pending areas use explicit enquiry prompts.

## Owner confirmations before launch

Please provide or approve:

1. Official opening hours
2. Membership prices, durations and payment terms
3. Actual equipment, facilities and services
4. Trainer names, qualifications and availability
5. Group class list and weekly timetable
6. Personal training availability and coaching options
7. Official social-media accounts
8. Owner-approved photos, logo and brand assets
9. Permission for any named member testimonial, quote or photograph
10. Confirmation of the exact business name and public address formatting

## Later phases

The existing foundation is ready for authentication, role-based access, member profiles, plans, M-Pesa Daraja STK Push with verified callbacks, attendance, bookings, trainer tools and reporting.

## Security notes

- Never commit `.env` or credentials.
- Keep M-Pesa secrets server-side; never use `NEXT_PUBLIC_` prefixes.
- Activate subscriptions only after signed callback verification and transaction reconciliation.
- Add rate limiting, CSRF/origin protections, audit logs and backups before production launch.
# pitbull
