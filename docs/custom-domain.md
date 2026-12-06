# Custom domain: orationmail.com

The site is a plain static build, so any static host can serve it at the apex
domain. This document covers the GitHub Pages path (fastest, no new accounts)
and the Cloudflare Pages alternative.

## Current DNS state (checked 2026-12-05)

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

The apex TTL is 15 seconds, so DNS changes take effect almost immediately.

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
- Add `CNAME Record`, host `www`, value `pmains.github.io.`, TTL Automatic.
- Leave every MX, SPF, and `mail` record exactly as it is.
- Remove any `URL Redirect Record` on host `@`, if one exists.

Verify:

```sh
dig +short orationmail.com A
dig +short www.orationmail.com
```

### 2. Tell GitHub Pages about the domain and rebuild from the root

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

## Future API subdomain

`api.orationmail.com` is intentionally not part of this static site. When the
backend is ready, add a DNS record that points at the Tailscale-routed device
(for example a `CNAME` to its `*.ts.net` name, or an `A` record to a Tailscale
address). Keep it out of this repository.
