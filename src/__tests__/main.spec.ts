import { beforeAll, beforeEach, describe, expect, it } from "vitest";

describe("main", () => {
    let input: HTMLInputElement;
    let button: HTMLButtonElement;
    let result: HTMLElement;

    beforeAll(async () => {
        document.body.innerHTML = '<div id="app"></div>';
        await import("../main");
        input = document.querySelector("#app input")!;
        button = document.querySelector("#app button")!;
        result = document.querySelector("#result")!;
    });

    beforeEach(() => {
        input.value = "";
        result.textContent = "";
    });

    it("rolls on Enter", () => {
        input.value = "4";
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        expect(result.textContent).toEqual(expect.stringMatching(/^Rolled: [1-4]$/));
    });

    it("rolls on submit click", () => {
        input.value = "4";
        button.click();
        expect(result.textContent).toEqual(expect.stringMatching(/^Rolled: [1-4]$/));
    });

    it("ignores other keys and empty input", () => {
        input.value = "4";
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "a" }));
        expect(result.textContent).toBe("");
        input.value = "  ";
        button.click();
        expect(result.textContent).toBe("");
    });

    it("rejects invalid notation", () => {
        for (const value of ["0", "7", "2.5", "abc", "0d6", "101d6", "2d7", "2x6"]) {
            input.value = value;
            button.click();
            expect(result.textContent).toContain("Enter dice like 2d12");
            expect(input.getAttribute("aria-invalid")).toBe("true");
        }
    });

    it("accepts every standard die and clears the invalid state", () => {
        for (const sides of [4, 6, 8, 10, 12, 20, 100]) {
            input.value = String(sides);
            button.click();
            expect(result.textContent).toMatch(/^Rolled: \d+$/);
            expect(input.hasAttribute("aria-invalid")).toBe(false);
        }
    });

    it("rolls multiple dice with NdS notation", () => {
        input.value = "3d4";
        button.click();
        const match = /^Rolled: (\d) \+ (\d) \+ (\d) = (\d+)$/.exec(result.textContent!);
        expect(match).not.toBeNull();
        const [a = 0, b = 0, c = 0, total] = match!.slice(1).map(Number);
        expect(a + b + c).toBe(total);
    });

    it("accepts d20 shorthand", () => {
        input.value = "D20";
        button.click();
        expect(result.textContent).toMatch(/^Rolled: \d+$/);
    });
});
