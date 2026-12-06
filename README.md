# OrationMail website

A small, static, bilingual marketing site for **OrationMail**, a voice-first
email assistant for iPhone.

**Live demo:** <https://pmains.github.io/orationmail-site/>
**Source:** <https://github.com/pmains/orationmail-site> Built with [Astro](https://astro.build/) and
deployed as plain HTML, CSS, and a tiny amount of inline SVG. There is no
JavaScript, no login, no analytics, and no live backend dependency.

## Pages

| English | Spanish | Purpose |
| --- | --- | --- |
| `/` | `/es/` | Homepage and three-step voice workflow |
| `/beta/` | `/es/beta/` | TestFlight status, installation, and test tasks |
| `/privacy/` | `/es/privacidad/` | Short privacy and support page |
| `/404.html` | — | Bilingual not-found page |

The language switcher is in the header on every page. The active language is
marked visually and with `aria-current`.

## Local development

Requires Node 22 or newer.

```sh
npm install
npm run dev
```

Build and preview the production output:

```sh
npm run build
npm run preview
```

## Editing content

Most public copy lives in one place:

- `src/i18n/copy.ts` — English and Spanish strings, metadata, headings, and all
  page copy.
- `src/config.ts` — TestFlight URL, support email, and the supported-provider
  list.
- `src/i18n/routes.ts` — English and Spanish route paths.
- `src/styles/global.css` — layout, color, focus, spacing, and responsive
  behavior.

Do not put beta test addresses, app passwords, API keys, or other credentials in
this repository. The site is public and static. The beta is deliberately
invitation-only; do not add a public sign-up or access-request form.

## The TestFlight link is updated in one place

Open `src/config.ts` and set:

```ts
testFlightInviteUrl: "",
```

Leave it empty while TestFlight is unapproved. Every TestFlight call-to-action
then renders **Coming soon** (or **Próximamente**) and no external link is
created. After Apple approves the invite link, paste the exact `https://` URL
here. The homepage badge, beta hero status, and beta sidebar all update from that
one value. A non-HTTPS value fails the build.

## Logo and brand assets

The supplied OrationMail mark is preserved as both vector and raster assets:

- `public/brand/logo.svg` — primary dark-green vector on a transparent background.
- `public/brand/logo-inverse.svg` — cream vector for dark backgrounds.
- `public/brand/logo-64.png`, `logo-192.png`, `logo-512.png`, `logo-1024.png` — scaled transparent PNGs.
- `public/brand/logo-inverse-512.png` — inverse PNG.
- `public/favicon.svg`, `favicon-32.png`, `favicon-16.png`, and `apple-touch-icon.png` — product icons.
- `assets/orationmail-logo-source.png` — the original supplied artwork.

The header and footer use the vector inline with `fill="currentColor"`, so the mark
is dark green on the light header and cream on the dark footer. If the artwork
changes, replace `src/components/BrandMark.astro` and the files in
`public/brand/` together.

## Supported providers

The configured real-mail pilot supports **Private Email** only. Gmail, Hotmail,
and AOL are deliberately omitted while they remain in pilot development. The
private beta uses a test setup and does not require a provider account.

## Accessibility

The site was built for blind and low-vision visitors:

- Semantic landmarks and one `h1` per page.
- A visible skip link as the first keyboard stop.
- Logical heading order and descriptive link text.
- A keyboard-visible double focus ring (light inner ring, blue outer ring).
- Tap targets of at least 44px for header, footer, language, local navigation,
  and button controls.
- Strong contrast; the palette is checked with axe WCAG 2.2 AA rules.
- No automatic animations, and reduced-motion is honored.
- Text reflows at 200% text size and at a 320px viewport.
- No third-party scripts, fonts, trackers, or network requests.

Run the automated checks:

```sh
npm test          # build + Playwright + axe on all six pages
npm run check     # Astro/TypeScript diagnostics
npm run validate:html
```

The current automated results and the remaining **manual iPhone VoiceOver**
checklist are in [`docs/accessibility-verification.md`](docs/accessibility-verification.md).
Automated tools cannot approve VoiceOver behavior on a physical device; that
remains a human release gate.

## Deployment

### Cloudflare Pages

The build output is `dist/`. `wrangler.toml` and `public/_headers` are included.
For a root-domain deployment:

```sh
npx wrangler login
npx wrangler pages project create orationmail --production-branch main
npm run build
npm run deploy:cloudflare
```

Or connect the repository in the Cloudflare dashboard with:

- Build command: `npm run build`
- Build output directory: `dist`
- Environment: `SITE_URL=https://your-production-host`, `BASE_PATH=/`

`public/_headers` supplies a strict Content Security Policy and related headers
on Cloudflare Pages. GitHub Pages ignores that file.

The apex domain `orationmail.com` currently resolves to a different host and its
HTTPS endpoint is not serving a valid certificate from this environment. Use the
Pages hostname until DNS/TLS is deliberately moved.

### GitHub Pages (interim static host)

This repository also includes `.github/workflows/deploy.yml`, which builds and
publishes the site to GitHub Pages on every push to `main`. For a project site,
the workflow computes `BASE_PATH` from the repository name automatically. The
workflow sets `SITE_URL` to `https://<owner>.github.io`; update that value when a
custom domain is ready.

Enable **Settings → Pages → Build and deployment → Source: GitHub Actions** once
for the repository.

## Future API subdomain

This site intentionally makes no API requests. The planned API subdomain and
its Tailscale routing belong in DNS/proxy configuration, not in this static
project. Do not add backend hostnames, test addresses, or credentials here.

## Privacy notes

- No cookies, analytics, login, forms, or third-party embeds.
- System fonts only.
- The site makes no outbound requests at runtime.
- The hosting provider may keep standard request logs under its own policy.
- Public privacy copy states the sovereign-AI commitment, that email data stays
  on OrationMail servers, that it is never shared with Microsoft, Google, Amazon
  or any other company, and that users can request deletion under the right to
  be forgotten. Copy lives in `src/i18n/copy.ts`.
- The contact address is **contact@orationmail.com**, configured in
  `src/config.ts`; confirm the mailbox is monitored before a public launch.
