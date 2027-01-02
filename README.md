# HAREESHA website

Public company website. Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, Motion, React Three Fiber, Supabase and Resend.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000, for editing
npm run build && npm start   # production build
```

Without Supabase, `ENQUIRY_STORAGE=local` saves enquiries to `.data/enquiries.jsonl`. This is for local use only.

## Edit the content

| What | File |
| --- | --- |
| Contact details, social links, legal name, story, team | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| Projects | `src/content/projects.ts`, with screens in `src/components/mockups/index.tsx` |
| Articles | `src/content/insights.ts` |
| Process | `src/content/process.ts` |
| Form choices, including budget ranges | `src/lib/enquiry/options.ts` |
| Colours and type | `src/app/globals.css` |

Anything set to `null` or `placeholder: true` in `site.ts` appears on the site as a dashed "to be added" marker. Search for `Placeholder>` to find the remaining ones in the privacy policy and terms.

## Structure

```
src/app            routes, metadata, sitemap, robots, sharing image, api/enquiries
src/content        all editable copy and data
src/components
  glass            GlassButton, GlassNavbar, GlassPanel, GlassModal, GlassFloatingCard, GlassPopover
  motion           intro ring, stream of light, focus-in arrivals, card tilt, smooth scrolling
  three            light field behind the hero, 3D object in the story
  story            six-scene scroll story
  mockups          product screens drawn in code
  lab              booking, store and dashboard demonstrations
  forms            contact form and Project Vision Builder
  home, layout, work, ui
  flow             live artwork: one scene per page or project in scenes.ts
src/lib            theme, motion and SEO helpers; enquiry/ holds the backend
supabase           database schema
scripts            functional, accessibility and screenshot checks
```

## Connect the services

1. **Supabase.** Create a project and run `supabase/migrations/0001_enquiries.sql` in the SQL editor. It creates the tables, the private `enquiry-files` bucket and the rate-limit function. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
2. **Resend.** Verify your domain, then set `RESEND_API_KEY`, `EMAIL_FROM` and `ENQUIRY_NOTIFY_EMAIL`. Without these, enquiries are still saved and the site does not claim an email was sent.
3. **Rate limiting.** Set `RATE_LIMIT_SALT` to a long random string.

## Deploy to Vercel

1. Push the repository and import it in Vercel. The framework is detected automatically.
2. Add every variable from `.env.example` except `ENQUIRY_STORAGE`. Set `NEXT_PUBLIC_SITE_URL` to the final address before building, because canonical links use it.
3. Deploy, send a test enquiry, and check the row in Supabase and both emails.

The form returns a clear error, and saves nothing, if Supabase is not configured in production.

## Checks

With the site running: `npm run test:e2e` and `npm run test:a11y` (both use installed Google Chrome). Also `npm run lint` and `npm run typecheck`. See `docs/TESTING.md`.
