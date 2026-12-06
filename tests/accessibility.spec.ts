import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type PageCase = {
  path: string;
  lang: "en" | "es";
  h1: string;
  status: string;
  name: string;
};

const pageCases: PageCase[] = [
  {
    path: "/",
    lang: "en",
    h1: "Find, hear, and reply to email by voice.",
    status: "Voice-first email for iPhone",
    name: "English home",
  },
  {
    path: "/privacy/",
    lang: "en",
    h1: "Plain-language privacy and support.",
    status: "Privacy and support",
    name: "English privacy",
  },
  {
    path: "/es/",
    lang: "es",
    h1: "Encuentra, escucha y responde correos con la voz.",
    status: "Correo por voz para iPhone",
    name: "Spanish home",
  },
  {
    path: "/es/privacidad/",
    lang: "es",
    h1: "Privacidad y soporte en lenguaje claro.",
    status: "Privacidad y soporte",
    name: "Spanish privacy",
  },
];

function formatViolations(
  violations: Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"],
): string {
  return violations
    .map((violation) => {
      const nodes = violation.nodes
        .map((node) => `  - ${node.target.join(" ")}: ${node.failureSummary}`)
        .join("\n");
      return `${violation.id} (${violation.impact ?? "unknown"}): ${violation.help}\n${nodes}`;
    })
    .join("\n\n");
}

for (const pageCase of pageCases) {
  test(`axe WCAG AA — ${pageCase.name}`, async ({ page }) => {
    await page.goto(pageCase.path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(
      results.violations,
      formatViolations(results.violations),
    ).toEqual([]);
  });

  test(`semantics and content — ${pageCase.name}`, async ({ page }) => {
    await page.goto(pageCase.path);

    await expect(page.locator("html")).toHaveAttribute("lang", pageCase.lang);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(pageCase.h1);
    await expect(page.locator("main#main-content")).toHaveCount(1);

    expect(
      await page.locator("script").count(),
      "The site should ship no JavaScript.",
    ).toBe(0);

    const bodyText = await page.locator("body").innerText();
    expect(bodyText.toLowerCase()).toContain(pageCase.status.toLowerCase());
    expect(bodyText).not.toMatch(/\b(Gmail|Hotmail|AOL)\b/i);
    expect(bodyText).not.toMatch(/synthetic|sintético|dummy/i);
    expect(bodyText).not.toMatch(/@example\.(com|org|net)/i);
    expect(bodyText).not.toMatch(/BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/);

    const viewport = await page
      .locator('meta[name="viewport"]')
      .getAttribute("content");
    expect(viewport).toContain("width=device-width");
  });
}

test("privacy pages state sovereign AI and deletion commitments", async ({
  page,
}) => {
  const cases = [
    {
      path: "/privacy/",
      terms: [
        "sovereign ai",
        "microsoft, google, amazon",
        "never shared",
        "right to be forgotten",
        "contact@orationmail.com",
      ],
    },
    {
      path: "/es/privacidad/",
      terms: [
        "ia soberana",
        "microsoft, google, amazon",
        "nunca se comparten",
        "derecho al olvido",
        "contact@orationmail.com",
      ],
    },
  ];

  for (const item of cases) {
    await page.goto(item.path);
    const body = (await page.locator("body").innerText()).toLowerCase();
    for (const term of item.terms) {
      expect(body, `${item.path} should mention "${term}"`).toContain(term);
    }
    expect(body).not.toContain("static");
    expect(body).not.toMatch(
      /private beta|testflight|real-mail pilot|beta privada|piloto con correo real/i,
    );
    expect(
      await page.locator('a[href^="mailto:contact@orationmail.com"]').count(),
    ).toBeGreaterThan(0);
  }
});

test("homepage uses the required examples and three steps", async ({ page }) => {
  await page.goto("/");
  const body = page.locator("body");
  await expect(body).toContainText("What bills did I have in October?");
  await expect(body).toContainText("Read the Pilot notes email.");
  await expect(body).toContainText("Ask");
  await expect(body).toContainText("Listen");
  await expect(body).toContainText("Reply");
});

test("language switcher moves between matching pages", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");

  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("internal links resolve", async ({ page, request }) => {
  const checked = new Set<string>();

  for (const pageCase of pageCases) {
    await page.goto(pageCase.path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).href),
      );

    for (const absolute of new Set(hrefs)) {
      const url = new URL(absolute);
      if (url.origin !== new URL(page.url()).origin) continue;
      if (url.protocol === "mailto:") continue;

      const target = `${url.pathname}${url.search}`;
      if (checked.has(target)) continue;
      checked.add(target);

      const response = await request.get(target);
      expect(
        response.status(),
        `${target} should resolve (linked from ${pageCase.path})`,
      ).toBe(200);
    }
  }
});

test("no third-party requests are made", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.origin !== "http://127.0.0.1:4321") {
      external.push(request.url());
    }
  });

  for (const pageCase of pageCases) {
    await page.goto(pageCase.path);
    await page.waitForLoadState("networkidle");
  }

  expect(external, "The site should be self-contained.").toEqual([]);
});
