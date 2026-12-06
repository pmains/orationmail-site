import { expect, test, type Page } from "@playwright/test";

const paths = [
  "/",
  "/beta/",
  "/privacy/",
  "/es/",
  "/es/beta/",
  "/es/privacidad/",
];

type FocusInfo = {
  tag: string;
  id: string;
  text: string;
  outlineWidth: number;
  outlineStyle: string;
  boxShadow: string;
  top: number;
  width: number;
  height: number;
};

async function focusInfo(page: Page): Promise<FocusInfo | null> {
  return page.evaluate(() => {
    const element = document.activeElement as HTMLElement | null;
    if (!element || element === document.body) return null;
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return {
      tag: element.tagName,
      id: element.id,
      text: (element.innerText || element.getAttribute("aria-label") || "")
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 100),
      outlineWidth: Number.parseFloat(style.outlineWidth) || 0,
      outlineStyle: style.outlineStyle,
      boxShadow: style.boxShadow,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  });
}

test("skip link is first, visible on focus, and moves focus to main", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await page.waitForTimeout(100);

  const skip = await focusInfo(page);
  expect(skip?.text).toMatch(/Skip to main content|Saltar al contenido/);
  expect(skip?.top).toBeGreaterThanOrEqual(0);
  expect(
    (skip?.outlineWidth ?? 0) >= 2 || (skip?.boxShadow ?? "none") !== "none",
  ).toBe(true);

  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("every keyboard stop has a visible focus indicator", async ({ page }) => {
  for (const path of paths) {
    await page.goto(path);

    const stops: FocusInfo[] = [];
    for (let index = 0; index < 36; index += 1) {
      await page.keyboard.press("Tab");
      const info = await focusInfo(page);
      if (!info) break;
      stops.push(info);
    }

    expect(stops.length, `Too few focus stops on ${path}`).toBeGreaterThan(8);

    for (const stop of stops) {
      expect(
        stop.outlineWidth >= 2 || stop.boxShadow !== "none",
        `No visible focus indicator on ${stop.tag} "${stop.text}" (${path})`,
      ).toBe(true);
    }

    const text = stops.map((stop) => stop.text).join(" | ");
    expect(text).toMatch(/Skip to main content|Saltar al contenido/);
  }
});

test("language switcher buttons align vertically", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });

    for (const path of paths) {
      await page.goto(path);
      const tops = await page
        .locator(
          '.language-switcher a, .language-switcher [aria-current="true"]',
        )
        .evaluateAll((elements) =>
          elements.map((element) => element.getBoundingClientRect().top),
        );

      expect(tops.length, `Expected two language controls on ${path}`).toBe(2);
      expect(
        Math.abs(tops[0] - tops[1]),
        `Language controls are misaligned on ${path} at ${width}px`,
      ).toBeLessThanOrEqual(1);
    }
  }
});

test("header, footer, language, and button targets are at least 44px tall", async ({
  page,
}) => {
  const selectors = [
    ".site-header a",
    ".site-footer a",
    ".language-switcher a",
    ".primary-nav a",
    ".local-nav a",
    ".button",
  ].join(", ");

  for (const path of paths) {
    await page.goto(path);
    const undersized = await page.locator(selectors).evaluateAll((elements) =>
      elements
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.height < 44;
        })
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return `${element.tagName} "${(element.textContent ?? "").trim()}" ${Math.round(rect.width)}×${Math.round(rect.height)}`;
        }),
    );

    expect(
      undersized,
      `Interactive targets under 44px on ${path}`,
    ).toEqual([]);
  }
});

test("pages reflow at 390px with text enlarged to 200%", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const path of paths) {
    await page.goto(path);
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
    await page.waitForTimeout(80);

    const metrics = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));

    expect(
      metrics.scrollWidth,
      `Horizontal overflow on ${path} at 200% text`,
    ).toBeLessThanOrEqual(metrics.viewport + 1);

    const slug = path.replaceAll("/", "_") || "home";
    await page.screenshot({
      path: `test-results/zoom-200-${slug}.png`,
      fullPage: true,
    });
  }
});

test("pages reflow at 320px at normal text size", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });

  for (const path of paths) {
    await page.goto(path);
    const metrics = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));

    expect(
      metrics.scrollWidth,
      `Horizontal overflow on ${path} at 320px`,
    ).toBeLessThanOrEqual(metrics.viewport + 1);
  }
});
