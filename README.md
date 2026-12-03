# Aurelia — Sample Luxury Residences (horizontal scroll)

A cinematic horizontal-scroll showcase for the fictional AURELIA luxury
tower (District 1, Ho Chi Minh City). One continuous panorama: tower by the
river, up the facade, through the full-glass penthouse window, room by room,
floor plan, residences, amenities and private viewing.

Deployed with Cloudflare Pages at https://aurelia.silkconcept.net.

## How it builds

The page is a single self-contained `template.html` plus 20 photographic
frames stored as base64 text in `assets-b64/` (kept as text so the site can
be pushed through text-only tooling). The Pages build runs `node build.mjs`,
which inlines the frames back into the template and writes `dist/index.html`.
