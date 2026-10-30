# Vagaro booking integration

Pre-deployment checks performed on October 30, 2026 using Chrome on Windows and
responsive viewport emulation.

The widget was subsequently refreshed with the owner's latest generated code.
Vagaro's response confirms `IsShowMobileAppWidget: false`; both the embed endpoint
and updated direct booking URL returned HTTP 200 for Beauty Blend Lab. The loader
logic is unchanged after normalizing the widget identifiers and encrypted URLs.

## What changed

- One official embedded widget in the appointment section, styled within the
  site's existing rose, wine and cream palette.
- Booking links in the fixed header, hero, both service cards and footer.
- The owner's direct Link widget opens in a separate tab from the booking card.
- A 15-second loading timeout replaces an empty embed with the direct action.
- Accessible iframe title, 44px-or-larger booking links, preserved pinch zoom,
  no-JavaScript links and phone contact, and no floating WhatsApp obstruction
  while the booking section is visible.
- Cloudflare headers allow the required Vagaro origin without a wildcard.

## Verified flows

| Check | Result |
| --- | --- |
| Production build | `npm.cmd run build`: Astro checks and static build passed; zero diagnostics. |
| Production security policy | Local static preview served the actual `dist/_headers` security headers. No parent-page CSP errors were observed. |
| Mobile booking, 390 × 844 | Opened the owner's Link widget from the site, selected Custom Blend Lipstick, saw Estela Schmidt and available times, selected a time and reached the Vagaro sign-in screen. |
| Desktop booking, 1440 × 1000 | Opened the same Link widget, selected Custom Blend Liquid Foundation, saw available times, selected a time and reached the Vagaro sign-in screen. |
| Responsive page layout | Checked 320, 390, 768, 1024 and 1440px widths. Document content width matched client width at each size. The 320px scrollbar overflow was corrected. |
| Navigation | Header booking action reached the section below the fixed header. Header, hero, service and footer booking links target `#appointment`. |
| Accessibility | A single zoom-enabled viewport remains after the vendor loader runs. Primary booking buttons are at least 44px high. Focus indicators and the titled iframe are present. |
| Loading fallback | When the iframe did not load, the empty embed collapsed and the owner's direct action remained available. |

No account was created, no customer details were entered, and no real appointment
or payment was submitted. Completion after authentication is outside the tested
flow. Device sizes were emulated; physical iOS/Safari and Android devices were
not tested.

## Inline-widget verification limit

The supplied loader successfully fetched its script and stylesheet and created
the correct Vagaro iframe, but the iframe remained blank in the local browser.
A minimal independent page containing only the owner's direct widget in an
iframe also remained blank, without the site's CSS, scripts or security policy.
The exact direct widget loaded successfully as a top-level page.

This isolates the observed failure from the site's layout, but does not establish
its cause. The inline calendar, auto-height and recovery after a late load still
need verification on the live HTTPS origin. The direct booking flow was tested
successfully and remains usable while the inline frame is unavailable.

The loader's legacy `/beautyblendlab/services/widget` URL returned Vagaro's
"page not found" screen. External links therefore use the owner's complete
encrypted `BusinessWidget.aspx?enc=...` URL rather than that legacy path.

## Evidence and reference

Local screenshots and the responsive measurements are saved under ignored
`.review/`: `booking-desktop.jpg`, `booking-mobile.jpg`,
`vagaro-desktop-times.jpg` and `booking-layout-checks.json`.

Vagaro's [official widget instructions](https://support.vagaro.com/hc/en-us/articles/204347860-Add-the-Booking-Widget-to-Your-Site)
describe the In Website and Link variants, desktop/mobile previews and theme
color settings. The original generated embed was retained; surrounding styles
handle the host layout. Internal widget colors and service settings belong in
Vagaro's Booking Widget settings.
