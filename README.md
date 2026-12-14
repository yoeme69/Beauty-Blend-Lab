# Beauty Blend Lab

Production-ready static marketing website for Beauty Blend Lab by Estela Schmidt, NY Licensed Esthetician.

## Stack

- Astro
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Static deployment
- Cloudflare Pages

No application backend, database, authentication, CMS, Supabase, or Vercel.
Online appointment booking is handled by Vagaro's hosted widget.

## Local development

```bash
npm install
npm run dev
```

On Windows PowerShell, run `npm.cmd run dev` from the project folder. Open
`http://127.0.0.1:4321/`; Astro reloads the page when files change. Stop the server
with `Ctrl+C`.

## Navigation and guides

`SiteHeader.astro` links to the home sections and `/about-me/`. The two
foundation guides appear under **Guides** on desktop and directly in the
mobile menu. Each guide has its own static URL, `/custom-blend/` or
`/foundation-ingredients/`.

`src/config/guides.ts` supplies the guide pages, menu labels and sitemap paths.
Keep the original PDFs in `public/guides/`. Each page offers a new-tab link
and a download link to the same file. The biography lives in
`src/pages/about-me.astro`. Booking links from all three pages return to
`/#appointment` on the home page.

## Studio material and contact

The shared layout includes a WhatsApp contact button for `+1 (845) 670-8740`.
The home page combines two generated editorial campaign images with three retouched workshop
photos, a real portrait frame of Estela, and a 7.5-second silent montage from the selected Facebook video. Original
source files are preserved. Asset provenance and edit prompts are recorded in
`src/assets/estela/README.md` and `src/assets/estela/EDIT-PROMPTS.md`.
Campaign asset provenance and generation prompts are recorded in `src/assets/campaign/README.md`.

The temporary `.review/` folder is ignored by Git and is not published.
The original `videos y material tia estela/` folder stays local and is ignored by
Git. The selected, edited assets needed by the site are included under
`src/assets/` and `public/`.
Google Tag Manager is pending: the user requested creating its dedicated container
from scratch later. No unrelated container has been connected.

## Online booking

`src/config/booking.ts` holds the owner's official Vagaro embed script and direct
Link widget URL. Preserve the full encrypted query string, including `+`, `/`,
and `=` characters. Do not rebuild it with form-style URL parameter encoding.

The home page embeds one widget in `BookingSection.astro`. Header, hero, service
and footer links lead to `#appointment`; two external links open the owner's
direct widget in a new tab. WhatsApp and phone remain available for questions.
The floating WhatsApp control hides while the booking section is visible so it
cannot cover calendar controls; the section has its own inline contact links.
The loader controls iframe height and internal booking UI. Host styles keep its
container within the page width. `booking.ts` adds an iframe title and preserves
the site's pinch-zoom-friendly viewport when the loader injects a duplicate.

If the iframe does not finish loading after 15 seconds, the empty embed is
collapsed and the direct link becomes the primary action. A late successful
load restores the embed. The direct link and phone also work without local JS.
The Cloudflare CSP in `public/_headers` permits Vagaro scripts, styles, images,
connections and frames on `https://www.vagaro.com` without broad wildcards.

The loader's legacy `/beautyblendlab/services/widget` URL returned a Vagaro error
page during verification; external buttons use the owner's encrypted Link
widget instead. See [booking verification](docs/booking-verification.md) for the
tested flow and the limit on local iframe verification.

Official reference: [Add the Booking Widget to Your Site](https://support.vagaro.com/hc/en-us/articles/204347860-Add-the-Booking-Widget-to-Your-Site).

## Production build

```bash
npm run build
```

The production output is generated in `dist/`.

## Search and link previews

`src/config/site.ts` is the source of truth for the public origin
(`https://beautyblendlab.com/`), search title, description, social card and content
modification date. The sitemap and robots.txt are generated as static files from
that configuration. Update `lastModified` only after substantive page changes.

The business provides a local, appointment-based service in New York State.
The home page and Organization/Service `areaServed` markup use only New York.
Estela's biography mentions her education, career and the Hudson Valley.
Keep the service area at state level in metadata and avoid implying a street
address or statewide travel service.

The shared layout renders canonical, Open Graph and Twitter card tags in the
initial HTML. The home page includes linked Organization, Person, WebSite,
WebPage, ImageObject and Service JSON-LD. Physical address, hours, prices and
reviews are not included because they have not been supplied. The 404 is noindex
and excluded from the sitemap. Tracking parameters are omitted from canonicals.

The social preview is `public/social/beauty-blend-lab-share-v2.jpg` (1200 x 630).
Its filename differs from the original `/og.png` to give crawlers a new image URL.
Generation details are in `src/assets/campaign/SOCIAL-PREVIEW.md`. SVG and PNG
favicons use a simplified flask and lipstick motif; the full supplied brand logo
is served at `/brand/beauty-blend-lab-logo.png` for structured data.

After the final visual review and deployment:

1. Verify the published canonical and social image use `beautyblendlab.com`, and
   that `/robots.txt`, `/sitemap.xml` and the JPEG return 200 with correct types.
2. Inspect the home page in Search Console, submit the updated sitemap, then
   request a recrawl of the published home page. Do not submit the local preview.
3. Use Facebook Sharing Debugger to fetch the published URL again; messaging
   platforms may cache their previous previews. Google chooses its own snippet
   and can show text other than the supplied meta description.

Reference: [Google snippets](https://developers.google.com/search/docs/appearance/snippet),
[canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls),
[Open Graph](https://ogp.me/).

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `22`

The site includes Cloudflare Pages `_headers` and `_redirects` files in `public/`.

## GitHub deployment flow

The production source is [yoeme69/Beauty-Blend-Lab](https://github.com/yoeme69/Beauty-Blend-Lab).
Push reviewed changes to `main` to trigger the connected Cloudflare Pages build.
After deployment, verify the new booking widget and security headers at
`https://beautyblendlab.com/`.
