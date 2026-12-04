# Multi-page review

December 3, 2026. Local preview: http://127.0.0.1:8000/

## Routes

Home, Work, About, Dutchie, HagSpot, Dugsi, and a custom 404 page. Photography is deferred until images are supplied and approved. Shared CSS and JavaScript; no framework, runtime dependencies, or build step.

## Design

The reference informed compact reading rhythm, personal tone, and editorial hierarchy. No reference code, fonts, measurements, terminal effects, photo arrangements, or cards were copied. The homepage retains the full timeline below About; details move to focused pages. Small original-color logos sit on a neutral timeline without tiles.

## Validation

Run `node scripts/check-pages.cjs` with the local server running and the existing optional test dependencies installed. The checker covers seven pages at 390, 768, and 1440 pixels, axe WCAG A/AA rules, internal links, image decoding, console errors, keyboard skip navigation, reduced motion, 200% text sizing at 320 pixels, and navigation without JavaScript. Results are in `results.json`; screenshots are named by route and width.

HagSpot and GitHub external destinations returned HTTP 200. LinkedIn previously blocked automation; its URL remains matched to the résumé. Email links are not sent as part of testing. The custom 404 document is checked directly; production Netlify fallback behavior is not exercised before deployment.

## Content decisions

No graduation date, revenue figure, or em dash in rendered page content. Original résumé remains unchanged by explicit request. Interests are supplied by the owner. Project repositories remain at the previously inspected commits. Dugsi remains in development with no public implementation link. No numeric hackathon placement is asserted.

The pre-existing local edit hid the large contact section. Its original source is preserved in the ignored local review folder; the remodel uses compact email/profile links instead. No personal photo directories were searched.

## Review sequence

The structure PR targets the previous timeline branch. The validation/polish PR targets the structure branch. Neither is merged into production. GitHub self-approval is unavailable for the account opening these PRs; ready-for-review status is not a formal approval.
