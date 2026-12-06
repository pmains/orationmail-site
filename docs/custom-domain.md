# Custom domain: orationmail.com

**Status: live.** `https://orationmail.com/` and `https://www.orationmail.com/`
serve the site from GitHub Pages with an enforced Let's Encrypt certificate
(cut over 2026-12-05). `pmains.github.io/orationmail-site/` now redirects to the
apex. The steps below are kept as the record of how it was done, plus the
Cloudflare alternative if the site ever moves.

The site is a plain static build, so any static host can serve it at the apex
domain. This document covers the GitHub Pages path (fastest, no new accounts)
and the Cloudflare Pages alternative.

## DNS before the cutover (2026-12-05)

| Record | Value | Notes |
| --- | --- | --- |
| Registrar | Namecheap | Expires 2027-07-09 |
| Nameservers | `dns1/dns2.registrar-servers.com` | Namecheap BasicDNS |
| `orationmail.com` A | `34.111.179.208` | Google Cloud (an older deployment). HTTP 301s to HTTPS, but TLS resets. Not serving. |
| `orationmail.com` MX | `mx1.privateemail.com`, `mx2.privateemail.com` (10) | Live mail. Do not touch. |
| `orationmail.com` TXT | `v=spf1 include:spf.privateemail.com ~all` | Live mail. Do not touch. |
| `orationmail.com` TXT | `replit-verify=...` | Leftover Replit verification. Harmless; removable. |
| `mail.orationmail.com` | CNAME `privateemail.com` | Webmail. Do not touch. |
| `www` | none | To be added. |
| DKIM / DMARC | none published | Optional hardening for mail; separate task. |

After cutover the apex resolves to GitHub's four `A` and four `AAAA` records,
`www` is a `CNAME` to `pmains.github.io`, SPF and MX are unchanged, and the
`replit-verify` TXT was removed. Namecheap's Automatic TTL is 30 minutes, so
public resolvers can serve the old address for up to that long (negative
caching of the previously empty `www` name can take about an hour).

## Option A — GitHub Pages custom domain (recommended first step)

No Cloudflare account is needed. GitHub issues and renews a free TLS
certificate, and `https://pmains.github.io/orationmail-site/` keeps working
until the custom domain is configured.

Downside: GitHub Pages ignores `public/_headers`, so the strict Content
Security Policy in that file is only enforced if the site moves to Cloudflare
later.

### 1. Point DNS at GitHub Pages (Namecheap)

Namecheap → Domain List → `orationmail.com` → **Advanced DNS**:

- **Delete** the existing `A Record` for host `@` pointing to `34.111.179.208`.
- Add four `A Record` rows, host `@`, TTL Automatic:
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- Add four `AAAA Record` rows, host `@`:
  - `2606:50c0:8000::153`
  - `2606:50c0:8001::153`
  - `2606:50c0:8002::153`
  - `2606:50c0:8003::153`
- Add `CNAME Record`, host `www`, value `pmains.github.io`, TTL Automatic.

A CNAME target is a **hostname only**: no `https://`, no trailing path, no port.
`pmains.github.io/orationmail-site` is invalid — DNS would read the whole string
as the hostname and the record would fail. The `/orationmail-site/` part is a
path on GitHub's server, not part of the DNS name.
- Leave every MX, SPF, and `mail` record exactly as it is.
- Remove any `URL Redirect Record` on host `@`, if one exists.

Verify:

```sh
dig +short orationmail.com A
dig +short www.orationmail.com
```

### 2. Tell GitHub Pages about the domain and rebuild from the root (done)

```sh
gh api -X PUT repos/pmains/orationmail-site/pages \
  -f cname=orationmail.com
gh variable set SITE_URL --body "https://orationmail.com"
gh variable set BASE_PATH --body "/"
gh workflow run deploy.yml
```

The workflow uses those repository variables when present and otherwise falls
back to the `/orationmail-site/` project-site path. Expect the certificate to
appear within about 15 minutes; then tick **Enforce HTTPS** in
**Settings → Pages**.

### 3. Confirm

```sh
curl -sSI https://orationmail.com/ | head -5
curl -sSI https://www.orationmail.com/ | head -5
```

Both should return `200`. `http://` should redirect to `https://`.

## Option B — Cloudflare Pages

Useful later if you want the `public/_headers` security policy enforced, a CDN,
or Cloudflare-hosted DNS for the planned `api.orationmail.com` subdomain.

1. Create a free Cloudflare account and add `orationmail.com` as a zone.
   Cloudflare scans and imports the existing records.
2. **Before saving the nameserver change**, confirm the imported zone still has:
   - `MX` → `mx1.privateemail.com` and `mx2.privateemail.com`, priority 10
   - `TXT` SPF → `v=spf1 include:spf.privateemail.com ~all`
   - `CNAME` `mail` → `privateemail.com`
   Missing MX records means `contact@orationmail.com` stops receiving mail.
3. Change the nameservers at Namecheap to the two Cloudflare assigns.
4. Create a Pages project named `orationmail` from this repository:
   - Build command `npm run build`
   - Output directory `dist`
   - Variables `SITE_URL=https://orationmail.com`, `BASE_PATH=/`
5. Add `orationmail.com` and `www.orationmail.com` as custom domains on the
   Pages project. Cloudflare creates the proxied records and certificate.

Or deploy from this machine instead of connecting the repository:

```sh
npx wrangler login
npm run deploy:cloudflare
```

## Can the apex be a CNAME?

No. A `CNAME` cannot coexist with other records at the same name, and the apex
already carries `MX` and SPF `TXT` records. Publishing an apex `CNAME` would
break mail. Namecheap states this explicitly: do not create a `CNAME` for the
bare `@` host, because it can affect MX delivery.

Two valid apex options:

- Four `A` records plus four `AAAA` records (listed above), or
- One `ALIAS` record for `@` pointing at `pmains.github.io`. `ALIAS` is a
  Namecheap-supported flattening record that *can* coexist with MX and follows
  GitHub's IP changes for you.

Subdomains are unaffected either way. `app`, `api`, and `www` can each be a
normal `CNAME` while the apex stays on `A`/`ALIAS` records.

## Subdomains served through Tailscale

DNS is fine with `app.orationmail.com CNAME <device>.<tailnet>.ts.net`. The
problem is on the Tailscale side, not in DNS:

- **Funnel** can only serve DNS names inside your tailnet's own domain
  (`<tailnet>.ts.net`). A request for `app.orationmail.com` arrives with a
  different SNI and `Host`, so the Funnel relay has no route for it, and the
  `*.ts.net` certificate would not match the custom name.
- **Serve** (tailnet-only) has the same naming restriction.

So a bare `CNAME` to a `*.ts.net` name is not enough for a public custom
hostname. Workable patterns:

1. **Cloudflare Tunnel** on the application host. Create a tunnel, then point
   `app.orationmail.com` at `<tunnel-id>.cfargotunnel.com`. Cloudflare issues the
   certificate for the custom name and the tunnel reaches the app over an
   outbound connection, so no inbound ports are opened. Requires the zone on
   Cloudflare.
2. **A small public reverse proxy** (Caddy, nginx) that holds a certificate
   for `app.orationmail.com` and proxies over Tailscale to the device's
   `100.x.y.z` address. Same idea, one more machine to run.
3. **Accept the `*.ts.net` URL** for the app and use `orationmail.com` only for
   the marketing site. Simplest, and it keeps the public site and the app fully
   independent.

Whatever the choice, keep `api`/`app` records out of this repository's build
configuration; the static site must never depend on the backend being awake.
