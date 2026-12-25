import { expect, type Page } from "@playwright/test";

export const PASSWORD = "curavia123";

export async function login(page: Page, email: string, password = PASSWORD) {
  await page.goto("/login");
  await page.getByLabel("Email or phone").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  // success redirects to a dashboard; failure stays on /login and shows the error under the form
  await Promise.race([page.waitForURL(/\/(app|console|hospital)/), page.locator("p[role=alert]").waitFor()]);
}

export async function logout(page: Page) {
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL("/");
}

export const pdf = (name: string) => ({
  name,
  mimeType: "application/pdf",
  buffer: Buffer.from("%PDF-1.1\n1 0 obj<<>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF"),
});

/** Answers the coordinator's questions one by one, up to (not including) the final "Create my account" click. */
export async function converse(page: Page, o: { name: string; iso: string; phone: string; email: string; password: string }) {
  const next = () => page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Your name").fill(o.name); await next();
  await page.getByLabel("Country").selectOption(o.iso); await next();
  await page.getByLabel("Phone / WhatsApp").fill(o.phone); await next();
  await page.getByLabel("Email").fill(o.email); await next();
  await page.getByLabel("Password").fill(o.password); await next();
  await expect(page.getByRole("button", { name: "Create my account" })).toBeVisible();
}
