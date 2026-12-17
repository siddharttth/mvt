import { test, expect } from "@playwright/test";
import { login } from "./helpers";

test("public pages render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Treatment in India/ })).toBeVisible();
  await page.goto("/hospitals");
  await expect(page.getByText("Medanta Bone and Joint Institute")).toBeVisible();
});

test("seeded patient sees quotes, booking and a live trip timeline", async ({ page }) => {
  await login(page, "patient@curavia.test");
  await page.getByRole("link", { name: /Right knee replacement/ }).click();
  await page.getByRole("link", { name: /^Quotes/ }).click();
  await expect(page.getByText("Your choice")).toBeVisible();
  await page.getByRole("link", { name: "Trip" }).click();
  await expect(page.getByRole("heading", { name: /Pickup at Delhi T3/ })).toBeVisible();
  await page.getByRole("link", { name: "Chat" }).click();
  await expect(page.getByText(/Welcome to Delhi, Amina/)).toBeVisible();
});

test("coordinator sees the pipeline and vendors", async ({ page }) => {
  await login(page, "coordinator@curavia.test");
  await expect(page.getByRole("heading", { name: "Case pipeline" })).toBeVisible();
  await expect(page.getByText("In India · 1")).toBeVisible();
  await page.goto("/console/vendors");
  await expect(page.getByText("Ravi Kumar")).toBeVisible();
});

test("access control: roles and ownership are enforced", async ({ page, request }) => {
  // anonymous users are sent to login
  await page.goto("/console");
  await expect(page).toHaveURL(/\/login/);

  // a patient cannot open the console
  await login(page, "patient@curavia.test");
  await page.goto("/console");
  await expect(page).toHaveURL("/app");

  // a patient cannot open another patient's case or its files
  const href = await page.getByRole("link", { name: /Right knee replacement/ }).getAttribute("href");
  await page.context().clearCookies();
  await login(page, "patient2@curavia.test");
  const res = await page.goto(href!);
  expect(res?.status()).toBe(404);

  // unauthenticated file access is refused
  expect((await request.get("/api/files/does-not-matter")).status()).toBe(401);
});

test("wrong password shows an error", async ({ page }) => {
  await login(page, "patient@curavia.test", "nope-nope");
  await expect(page.getByText("Wrong email, phone or password")).toBeVisible();
});
