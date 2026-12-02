# TackTech Full-Site Redesign

## Direction

Rebuild the page as a bold, forward-looking digital systems studio: editorial scale, asymmetric composition, vivid signal colors, and restrained motion. Replace the current navy-and-gold-heavy presentation with ink, clean white, electric cobalt, acid-lime, and small coral accents. Use a distinctive geometric display face, a highly readable body face, and compact mono labels.

## What changes

- Refresh the global design tokens and font loading, then recompose every section so the new visual language feels consistent from navigation through footer.
- Give the first screen a more immersive, expressive layout, upgrading the existing lazy, client-only 3D network to match the new palette and using real TackTech project imagery as evidence of the work.
- Replace repetitive boxed layouts with varied editorial grids, strong section bands, visual process cues, and prominent project showcases, adapting cleanly to narrow screens.
- Restyle the navigation, buttons, form fields, focus states, and mobile menu without changing their existing behavior.

## What stays intact

- Keep TackTech's name, logo artwork, tagline, section copy, services, process, portfolio projects and screenshots, organisation types, location, contact details, and anchor navigation.
- Keep the contact form fields, validation, and preview-only success confirmation; do not add email sending or backend services.
- Keep page-level SEO and social metadata. Do not invent business claims, statistics, or testimonials.

## Technical notes

- Continue using the existing single-page section composition and editable content module.
- Use semantic Tailwind v4 tokens from `src/styles.css`; load the chosen fonts through the root route head.
- Preserve the decorative scene's lazy client-only boundary and reduced-motion behavior.
- Check the finished page at desktop and mobile sizes, confirm the contact flow still works, and review the current build and browser diagnostics.