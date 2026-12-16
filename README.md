# Lila Nails — Compact mobile template

A single-page Spanish nail salon template focused on business name, address, hours, a quick WhatsApp appointment request, and an optional three-photo gallery. White, charcoal, and lilac styling.

## Open and personalize

Extract the folder and open `index.html`. No Node.js server, package installation, database, or build step is needed.

Edit `config.js` to set the business name, tagline, city, address, hours, phone, maps link, and WhatsApp number. WhatsApp requires country code plus number with digits only. Blank contact buttons show a setup message. Set `exampleMode` to false after replacing sample information.

Appointments are requested and confirmed through WhatsApp. The template does not check availability or make automatic reservations.

## Photos

Set `showGallery` to false to hide the gallery entirely. Otherwise the first three photos are displayed in square frames at every screen size. To use your own photos, put optimized JPG or WebP files in `assets/` and change the `src`, `alt`, and `caption` entries in `config.js`. The screen-reader description should accurately explain the real design.

This small version has no online photo manager. Photograph changes are made in the project files and published with the site.

## Files and upload

| File | Purpose |
| --- | --- |
| `index.html` | Main page and fallback example content |
| `styles.css` | Layout, colors, responsive design, and square photos |
| `config.js` | Public business details and gallery settings |
| `app.js` | Configured links, information, and photo viewer |
| `assets/logo.svg` | Sample local logo |

Upload the contents of this folder yourself, keeping `index.html` at the root of the publishing directory. This version supports static hosting. No files have been uploaded to GitHub on your behalf.

## Accessibility and performance

Includes Spanish metadata, semantic headings, a skip link, image descriptions, visible focus, keyboard-operated photo dialogs, reduced-motion support, forced-color styles, and room reserved for the mobile booking bar. Uses system fonts and no embedded map, framework, tracking script, or form.

JavaScript applies configuration and activates WhatsApp links and the gallery. Core example information and map links remain available without JavaScript; update the fallback HTML as well if customized no-JavaScript content is required.

Initial syntax and structural checks are completed. Visual/device and real screen-reader testing are still needed before use with clients. No accessibility certification is claimed.

## Example photo credits

The examples load from Pexels. They are stock photographs, not work claimed to belong to the fictional salon.

- Gabriel Puyén — [manicure with red polish](https://www.pexels.com/photo/woman-getting-manicure-in-salon-6135695/).
- Yan Krukau — [hands with dark manicured nails](https://www.pexels.com/photo/photo-of-a-person-with-nail-polish-touching-her-arm-7020090/).
- cottonbro studio — [colorful nail art](https://www.pexels.com/photo/close-up-shot-of-hands-with-colorful-nail-polish-5871825/).
- Kaboompics — [application of clear nail polish](https://www.pexels.com/photo/hands-doing-manicure-5238012/).

For a client site, use authorized photographs of the salon's own work and write accurate image descriptions.

Created for Marcel Wilson with AI assistance. A reuse license has not been selected.
