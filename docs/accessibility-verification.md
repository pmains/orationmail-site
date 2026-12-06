# Accessibility verification

Updated: December 5, 2026

## Automated results

Run from the project root:

```sh
npm test
npm run check
npm run validate:html
```

| Check | Result |
| --- | --- |
| Astro/TypeScript diagnostics | Pass (0 errors, 0 warnings) |
| HTML validation | Pass |
| axe WCAG 2.2 A/AA, six pages | Pass (0 violations) |
| Keyboard order and visible focus | Pass |
| Skip link visibility and target focus | Pass |
| 44px minimum targets (header, footer, language, local nav, buttons) | Pass |
| 200% text at 390px viewport | Pass (no horizontal overflow) |
| 320px viewport reflow | Pass (no horizontal overflow) |
| No JavaScript shipped | Pass |
| No third-party requests | Pass |
| Internal links resolve | Pass |
| Required English/Spanish copy and examples | Pass |
| TestFlight remains unlinked while URL is empty | Pass |
| Gmail, Hotmail, and AOL absent from provider content | Pass |
| Live GitHub Pages deployment, six pages, axe WCAG 2.2 AA | Pass |

The Playwright suite covers:

- `/`
- `/beta/`
- `/privacy/`
- `/es/`
- `/es/beta/`
- `/es/privacidad/`

Screenshots at 200% text are written to `test-results/zoom-200-*.png` during the
test run for visual review.

## Manual iPhone VoiceOver pass — not yet performed

Automated checks cannot prove that VoiceOver announces the right content, in the
right order, with usable speech and recovery. This must be completed on a
physical iPhone before the beta is described as VoiceOver-verified.

### Setup

1. Install the current TestFlight build on a physical iPhone.
2. Turn on VoiceOver: **Settings → Accessibility → VoiceOver**.
3. Use the private test setup only. Do not connect a real mailbox for this pass.
4. Keep a second person available to record results, but do not prompt the
   tester during the tasks.

### Website tasks

1. Open the English homepage. Swipe through the page. Confirm the skip link,
   brand, primary navigation, language switcher, headline, three steps, beta
   status, and footer are announced in a logical order.
2. Activate the language switcher and confirm the Spanish page is announced in
   Spanish and the current language is identified.
3. Use the rotor to navigate by headings. Confirm one `h1`, logical `h2`/`h3`
   order, and no skipped levels that make the page hard to scan.
4. Use the rotor to navigate by links. Confirm link names are descriptive out of
   context ("Read the beta guide", not "Read more").
5. Open the beta page. Confirm **Coming soon** and **Invite-only** are announced,
   and that the page does not present a public sign-up or access-request path.
6. Open the privacy page. Confirm the support email link is announced and opens
   a compose window.

### Beta app tasks

1. Ask “What bills did I have in October?” and confirm the answer is spoken.
2. Say “Read the Pilot notes email.” Interrupt the reading with the microphone.
3. Dictate a reply, listen to the full read-back, say “No,” and confirm nothing
   was sent.
4. Repeat and say “Yes.” Confirm one reply appears in the test inbox.
5. Repeat at a large Dynamic Type setting. Confirm the microphone, text field,
   settings, and sign-in/recovery controls remain reachable.
6. Record any wrong recipient, unconfirmed send, duplicate send, inaccessible
   recovery, or uninterruptible audio as a release blocker.

### Record

Record the iPhone model, iOS version, build, input method, each task's pass/fail,
the exact failure, and whether sighted help was needed. Do not record real email
content or credentials.
