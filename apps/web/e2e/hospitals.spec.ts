import { existsSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { PARTNER_DOCTORS, PARTNER_HOSPITALS } from "../prisma/partners-data";
import { DOCTOR_PHOTOS, HOSPITAL_PHOTOS } from "../src/lib/content/photos";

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

  test("a hospital's doctors page shows a photo where we have one and initials where we do not", async ({ page }) => {
    await page.goto("/hospitals");
    await page.locator("ol > li", { hasText: "Medanta Bone and Joint Institute" }).getByRole("link", { name: /Meet the doctors/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Medanta Bone and Joint Institute" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Dr. Ashok Rajgopal" })).toBeVisible();
    await expect(page.locator("img[src*='ashok-rajgopal']")).toHaveCount(1); // photo from the hospital's own profile
    await expect(page.locator("li", { hasText: "Dr. Suhail Wani" }).getByText("SW")).toBeVisible(); // no photo yet: initials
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

  test("every doctor photo is a real file with a credit, and no stock or remote photo is used", () => {
    const withPhoto = PARTNER_DOCTORS.filter((d) => d.photoUrl);
    expect(withPhoto.length).toBeGreaterThan(0);
    for (const d of withPhoto) {
      expect(d.photoUrl, d.name).toMatch(/^\/doctors\/[a-z-]+\.jpg$/);
      expect(existsSync(path.join(process.cwd(), "public", d.photoUrl!)), `${d.name}: file`).toBe(true);
      expect(DOCTOR_PHOTOS.some((c) => c.doctor === d.name && c.file === d.photoUrl), `${d.name}: credit`).toBe(true);
    }
    for (const c of DOCTOR_PHOTOS) expect(PARTNER_DOCTORS.some((d) => d.name === c.doctor && d.photoUrl === c.file), `${c.doctor}: unused credit`).toBe(true);
  });

  test("every hospital photo is a real file with a credit", () => {
    const withPhoto = PARTNER_HOSPITALS.filter((h) => h.photoUrl);
    expect(withPhoto.length).toBeGreaterThan(0);
    for (const h of withPhoto) {
      expect(existsSync(path.join(process.cwd(), "public", h.photoUrl!)), `${h.name}: file`).toBe(true);
      expect(HOSPITAL_PHOTOS.some((c) => c.hospital === h.name && c.file === h.photoUrl), `${h.name}: credit`).toBe(true);
    }
    for (const c of HOSPITAL_PHOTOS) expect(PARTNER_HOSPITALS.some((h) => h.name === c.hospital && h.photoUrl === c.file), `${c.hospital}: unused credit`).toBe(true);
  });

  test("BLK-Max and Apollo are listed with their doctors", async ({ page }) => {
    await page.goto("/hospitals");
    await page.getByLabel(/Search by treatment/).fill("liver transplant");
    await expect(page.getByRole("heading", { name: "BLK-Max Super Speciality Hospital" })).toBeVisible();
    await page.getByLabel(/Search by treatment/).fill("Apollo");
    await expect(page.locator("ol > li")).toHaveCount(2);
  });
});
