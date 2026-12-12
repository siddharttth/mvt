import { test, expect } from "@playwright/test";
import { PASSWORD, converse } from "./helpers";

const uniq = () => String(Date.now()).slice(-6) + Math.floor(Math.random() * 9);

test.describe("register: a conversation with your coordinator", () => {
  test("every answer is required before she goes on", async ({ page }) => {
    await page.goto("/register");
    const next = page.getByRole("button", { name: "Continue" });
    await expect(next).toBeDisabled();
    await page.getByLabel("Your name").fill("A");
    await expect(next).toBeDisabled();
    await page.getByLabel("Your name").fill("Auth Test");
    await expect(next).toBeEnabled(); await next.click();
    await expect(next).toBeDisabled(); // no country yet
    await page.getByLabel("Country").selectOption("KE");
    await next.click();
    await page.getByLabel("Phone / WhatsApp").fill("123"); // not a real number
    await expect(next).toBeDisabled();
    await page.getByLabel("Phone / WhatsApp").fill("712345678");
    await expect(next).toBeEnabled(); await next.click();
    await page.getByLabel("Email").fill("not-an-email");
    await expect(next).toBeDisabled();
    await page.getByLabel("Email").fill("auth@example.test");
    await next.click();
    await page.getByLabel("Password").fill("abc");
    await expect(next).toBeDisabled(); // too short
  });

  test("she greets you, adjusts to your time zone and answers questions", async ({ page }) => {
    await page.goto("/register?coordinator=siddharth");
    await expect(page.getByRole("img", { name: "Portrait of Siddharth" }).first()).toBeVisible();
    await expect(page.getByText("Hi, I'm Siddharth, from the Curavia team.")).toBeVisible();
    await page.getByLabel("Your name").fill("Aman Singh");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Lovely to meet you, Aman.")).toBeVisible();
    await page.getByLabel("Country").selectOption("GB");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator("p.lp-note:visible").filter({ hasText: /in India/ })).toBeVisible(); // the desk-hours sentence
    await page.getByRole("button", { name: "What does this cost?" }).click();
    await expect(page.getByText(/You only pay for treatment/)).toBeVisible();
  });

  test("the coordinator can be Siddharth or Asmi, and stays the same for a visitor", async ({ page }) => {
    await page.goto("/register?coordinator=asmi");
    await expect(page.getByRole("img", { name: "Portrait of Asmi" }).first()).toBeVisible();
    await page.goto("/register"); // no override: the choice is remembered
    await expect(page.getByRole("img", { name: "Portrait of Asmi" }).first()).toBeVisible();
    await page.goto("/login?coordinator=siddharth");
    await expect(page.getByRole("img", { name: "Portrait of Siddharth" }).first()).toBeVisible();
  });

  test("an answered question can be changed", async ({ page }) => {
    await page.goto("/register");
    await page.getByLabel("Your name").fill("Aman Singh");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Aman Singh" }).click();
    await expect(page.getByLabel("Your name")).toHaveValue("Aman Singh");
  });

  test("an email that already exists takes you back to that answer", async ({ page }) => {
    await page.goto("/register");
    await converse(page, { name: "Auth Test", iso: "KE", phone: `712${uniq().slice(0, 6)}`, email: "patient@curavia.test", password: PASSWORD });
    await page.getByRole("button", { name: "Create my account" }).click();
    await expect(page.locator("p[role=alert]")).toContainText("already registered");
    await expect(page.getByLabel("Email")).toBeVisible();
  });

  test("a phone number that already exists takes you back to that answer", async ({ page }) => {
    await page.goto("/register");
    await converse(page, { name: "Auth Test", iso: "KE", phone: "700000000", email: `new-${uniq()}@example.test`, password: PASSWORD }); // Amina's seeded +254700000000
    await page.getByRole("button", { name: "Create my account" }).click();
    await expect(page.locator("p[role=alert]")).toContainText("phone number is already registered");
    await expect(page.getByLabel("Phone / WhatsApp")).toBeVisible();
  });

  test("the greeter's face is alive: eyes blink, and the copy never calls her a patient coordinator or a nurse", async ({ page }) => {
    await page.goto("/register?coordinator=asmi");
    await expect(page.getByText("Hi, I'm Asmi, from the Curavia team.")).toBeVisible();
    const eyes = page.locator("svg.av .av-eyes").first();
    await expect(eyes).toBeAttached();
    expect(await eyes.evaluate((el) => getComputedStyle(el).animationName)).toContain("av-blink");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/nurse|patient coordinator/i);
  });

  test.describe("on a phone", () => {
    test.use({ viewport: { width: 390, height: 844 } });
    test("the same conversation works", async ({ page }) => {
      await page.goto("/register");
      await converse(page, { name: "Phone Person", iso: "KE", phone: "712345678", email: "phone.person@example.test", password: PASSWORD });
      await expect(page.getByRole("button", { name: "Create my account" })).toBeEnabled();
    });
  });
});

test.describe("sign in", () => {
  test("with a phone number", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email or phone").fill("+254 700 000000");
    await page.getByLabel("Password").fill(PASSWORD);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/app/);
    await expect(page.getByText("Right knee replacement").first()).toBeVisible();
  });

  test("a phone number without a country code is explained", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email or phone").fill("0700000000");
    await page.getByLabel("Password").fill(PASSWORD);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.locator("p[role=alert]")).toContainText("country code");
  });
});
