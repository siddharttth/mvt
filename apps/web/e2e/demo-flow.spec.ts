import { test, expect } from "@playwright/test";
import { login, logout, pdf, PASSWORD } from "./helpers";

// One unique case per run so the test never depends on leftover state.
const stamp = Date.now();
const email = `e2e-${stamp}@example.test`;
const condition = `Left hip replacement ${stamp}`;
const taskTitle = `Airport pickup at T3 ${stamp}`;
const chatMsg = `Welcome to India, see you at arrivals ${stamp}`;

async function openCaseAsCoordinator(page: import("@playwright/test").Page) {
  await login(page, "coordinator@curavia.test");
  await expect(page).toHaveURL("/console");
  await page.getByRole("link", { name: new RegExp(condition) }).click();
  await expect(page.getByRole("heading", { name: condition })).toBeVisible();
}

test.describe.serial("Curavia full demo flow", () => {
  test("1. patient registers and submits a case with a report", async ({ page }) => {
    await page.goto("/register");
    await page.getByLabel("Your name").fill("E2E Patient");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Country").selectOption("Kenya");
    await page.getByLabel("Password").fill(PASSWORD);
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page).toHaveURL("/app");

    await page.getByRole("link", { name: "Start your first case" }).click();
    await page.getByLabel("Condition or procedure needed").fill(condition);
    await page.getByLabel("What has happened so far?").fill("Pain for two years, walking is difficult, scans attached.");
    await page.locator('input[name="files"]').setInputFiles(pdf("hip-xray.pdf"));
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Submit case" }).click();

    await expect(page.getByRole("heading", { name: condition })).toBeVisible();
    await expect(page.getByRole("link", { name: "hip-xray.pdf" })).toBeVisible();
    await logout(page);
  });

  test("2. coordinator takes the case and sends it to two hospitals", async ({ page }) => {
    await openCaseAsCoordinator(page);
    await page.getByRole("button", { name: "Take this case" }).click();
    await page.getByLabel("Meridian Bone & Joint Institute").check();
    await page.getByLabel("Sahyadri Specialty Hospital").check();
    await page.locator("form", { hasText: "Send case to hospitals" }).getByRole("button", { name: "Send" }).click();
    await expect(page.getByText("Waiting · sent")).toHaveCount(2);
  });

  for (const [email, hospital, doctor, min, max] of [
    ["hospital@curavia.test", "Meridian", "Dr. Rohan Mehra", "6200", "7400"],
    ["hospital2@curavia.test", "Sahyadri", "Dr. Anil Joshi", "4800", "5600"],
  ]) {
    test(`3. ${hospital} desk replies with a quote`, async ({ page }) => {
      await login(page, email);
      await expect(page).toHaveURL("/hospital");
      await page.getByRole("link", { name: new RegExp(condition) }).click();
      await expect(page.getByRole("link", { name: "hip-xray.pdf" })).toBeVisible();
      await page.getByLabel("Consulting doctor").fill(doctor);
      await page.getByLabel("Preliminary opinion").fill("Suitable candidate for total hip replacement.");
      await page.getByLabel("Proposed procedure").fill("Total hip replacement");
      await page.getByLabel("Min (USD)").fill(min);
      await page.getByLabel("Max (USD)").fill(max);
      await page.getByLabel("Stay (days)").fill("5");
      await page.getByLabel("Included in estimate").fill("Surgery, implant, 5 nights");
      await page.getByRole("button", { name: "Send reply" }).click();
      await expect(page.getByText("Quote sent to the coordinator")).toBeVisible();
    });
  }

  test("4. coordinator publishes the quotes", async ({ page }) => {
    await openCaseAsCoordinator(page);
    await expect(page.getByText("Replied")).toHaveCount(2);
    await page.getByRole("button", { name: /Publish 2 quotes to patient/ }).click();
    await expect(page.getByRole("button", { name: /Publish/ })).toHaveCount(0);
  });

  test("5. patient compares quotes, books, agrees and pays the demo deposit", async ({ page }) => {
    await login(page, email);
    await page.getByRole("link", { name: new RegExp(condition) }).click();
    await page.getByRole("link", { name: /^Quotes/ }).click();
    await expect(page.getByRole("button", { name: "Choose this hospital" })).toHaveCount(2);
    await page.getByRole("button", { name: "Choose this hospital" }).last().click();

    await expect(page.getByRole("heading", { name: "Service agreement" })).toBeVisible();
    await page.getByRole("button", { name: "I agree" }).click();
    await expect(page.getByText(/Accepted/)).toBeVisible();
    await page.getByRole("button", { name: "Pay deposit (demo)" }).click();
    await expect(page.getByText("Paid", { exact: true })).toBeVisible();
    await logout(page);
  });

  test("6. coordinator plans the trip and messages the patient", async ({ page }) => {
    await openCaseAsCoordinator(page);
    const addTask = page.locator("form", { has: page.getByRole("button", { name: "Add task" }) });
    await addTask.locator('select[name="type"]').selectOption("AIRPORT_PICKUP");
    await addTask.locator('input[name="title"]').fill(taskTitle);
    await addTask.locator('input[name="scheduledAt"]').fill("2027-02-10T14:30");
    await addTask.locator('select[name="vendorId"]').selectOption({ label: "Ravi Kumar (driver)" });
    await addTask.getByRole("button", { name: "Add task" }).click();

    const task = page.locator("li", { hasText: taskTitle });
    await expect(task).toBeVisible();
    await task.getByRole("button", { name: "confirmed" }).click();
    await expect(task.getByRole("button", { name: "confirmed" })).toHaveClass(/bg-brand/);

    await page.getByPlaceholder("Write a message…").fill(chatMsg);
    await page.locator("form", { has: page.getByPlaceholder("Write a message…") }).getByRole("button", { name: "Send" }).click();
    await expect(page.getByText(chatMsg)).toBeVisible();
  });

  test("7. patient sees the confirmed trip task and the message", async ({ page }) => {
    await login(page, email);
    await page.getByRole("link", { name: new RegExp(condition) }).click();
    await page.getByRole("link", { name: "Trip" }).click();
    await expect(page.getByRole("heading", { name: taskTitle })).toBeVisible();
    await expect(page.getByText("Confirmed")).toBeVisible();
    await expect(page.getByText("Ravi Kumar")).toBeVisible();
    await page.getByRole("link", { name: "Chat" }).click();
    await expect(page.getByText(chatMsg)).toBeVisible();
  });
});
