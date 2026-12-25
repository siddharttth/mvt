import { expect, test } from "@playwright/test";

test.describe("partner hospitals", () => {
  test("lists the partners with no stock photos, claims or prototype wording", async ({ page }) => {
    await page.goto("/hospitals");
    await expect(page.getByRole("heading", { name: "Medanta Bone and Joint Institute" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Fortis Memorial Research Institute" })).toBeVisible();
    await expect(page.locator("img[src*='unsplash']")).toHaveCount(0);
    await expect(page.getByText("Where care crosses borders")).toBeVisible();
    const text = (await page.locator("body").innerText()).toLowerCase();
    for (const banned of ["prototype", "bids highest", "every week", "demo hospital"]) expect(text).not.toContain(banned);
  });

  test("a patient can search by treatment, doctor or city, and an empty search is explained", async ({ page }) => {
    await page.goto("/hospitals");
    const search = page.getByLabel(/Search by treatment/);
    const rows = page.locator("ol > li");
    const all = await rows.count();
    expect(all).toBeGreaterThanOrEqual(8);

    await search.fill("knee");
    await expect(page.getByRole("heading", { name: "Medanta Bone and Joint Institute" })).toBeVisible();
    expect(await rows.count()).toBeLessThan(all);

    await search.fill("Ashok Seth"); // a doctor's name
    await expect(page.getByRole("heading", { name: "Fortis Escorts Heart Institute" })).toBeVisible();
    await expect(rows).toHaveCount(1);

    await search.fill("zzzz");
    await expect(page.getByText("No hospital matches that search.")).toBeVisible();
    await page.getByRole("button", { name: "Show all hospitals" }).click();
    await expect(rows).toHaveCount(all);
  });

  test("a hospital's doctors page lists its specialists, with initials instead of photos", async ({ page }) => {
    await page.goto("/hospitals");
    await page.locator("ol > li", { hasText: "Medanta Bone and Joint Institute" }).getByRole("link", { name: /Meet the doctors/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Medanta Bone and Joint Institute" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Dr. Ashok Rajgopal" })).toBeVisible();
    await expect(page.locator("img[src*='unsplash']")).toHaveCount(0);
    await page.getByRole("link", { name: "Share your case" }).first().click();
    await expect(page).toHaveURL(/\/register/);
  });

  test("an unknown hospital has no doctors page", async ({ request }) => {
    expect((await request.get("/hospitals/not-a-real-id/doctors")).status()).toBe(404);
  });

  test("the list never sends commission or desk emails to the browser", async ({ request }) => {
    const html = await (await request.get("/hospitals")).text();
    expect(html).not.toContain("commissionPct");
    expect(html).not.toContain("intlDeskEmail");
  });
});
