import { expect, test } from "@playwright/test";

test("renders the app", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText("D20 Roller");
});

test("rolls dice on submit", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("textbox").fill("3d4");
    await page.getByRole("button", { name: "Roll" }).click();
    await expect(page.locator("#result")).toHaveText(
        /^Rolled: \d( \+ \d){2} = \d+$/,
    );
});

test("shows an error for invalid notation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("textbox").fill("2d7");
    await page.getByRole("textbox").press("Enter");
    await expect(page.locator("#result")).toContainText("Enter dice like 2d12");
    await expect(page.getByRole("textbox")).toHaveAttribute(
        "aria-invalid",
        "true",
    );
});
