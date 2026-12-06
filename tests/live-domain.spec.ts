import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Live check against the production domain. Opt in with:
//   LIVE_DOMAIN=1 npm run verify:domain
// Set LIVE_DOMAIN_MAP=<ip> to pin resolution when local DNS is still cached.
const live = process.env.LIVE_DOMAIN === "1";
const mappedIp = process.env.LIVE_DOMAIN_MAP;

test.skip(!live, "set LIVE_DOMAIN=1 to check the production domain");

test.use({
  baseURL: "https://orationmail.com",
  ...(mappedIp
    ? {
        launchOptions: {
          args: [
            `--host-resolver-rules=MAP orationmail.com ${mappedIp},MAP www.orationmail.com ${mappedIp}`,
          ],
        },
      }
    : {}),
});

const paths = ["/", "/privacy/", "/es/", "/es/privacidad/"];

for (const path of paths) {
  test(`live ${path} serves, passes axe, and uses root-relative URLs`, async ({
    page,
  }) => {
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `status for ${path}`).toBe(200);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);

    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    expect(
      hrefs.filter((h) => h.includes("/orationmail-site")),
      "no legacy base-path links",
    ).toEqual([]);

    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonical).toBe(`https://orationmail.com${path}`);
  });
}
