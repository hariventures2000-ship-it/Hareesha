# Testing report

Run on Windows 11, Node.js 22, Google Chrome, against the production build on `localhost:3000`.

| Check | Command | What it covers |
| --- | --- | --- |
| Build, types, lint | `npm run build`, `npm run typecheck`, `npm run lint` | 35 generated pages |
| Functional | `npm run test:e2e` | 17 checks: intro, section arrivals, pausing hero motion, every route, internal links, metadata, phone overflow at 360 px, themes, mobile menu, scroll story, reduced motion, all three demonstrations, filters, contact form, vision builder, API defences, SEO files |
| Accessibility | `npm run test:a11y` | axe WCAG 2.2 A/AA rules on 12 pages in light and dark |
| Visual | `node scripts/shots.mjs` | Screens reviewed at 390, 820, 1024, 1440 and 1920 px |

The accessibility scan leaves out the decorative footer wordmark and the product pictures, which are exposed to assistive technology as labelled images.

## Not tested

- Supabase storage and the SQL migration, because no project credentials were available. Enquiries were tested with the local file store.
- Email delivery through Resend, for the same reason.
- Safari, Firefox and physical phones.
- A real deployment to Vercel.

## Known message

Chrome's console shows one deprecation warning, `THREE.Clock`, from inside React Three Fiber. It has no effect on the page and will go when that library updates.
