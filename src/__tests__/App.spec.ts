import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import App from "../App.vue";

async function submit(value: string) {
	const wrapper = mount(App);
	await wrapper.find("input").setValue(value);
	await wrapper.find("form").trigger("submit");
	return wrapper;
}

describe("App", () => {
	it("mounts renders properly", () => {
		expect(mount(App).text()).toContain("D20 Roller");
	});

	it("shows the roll result", async () => {
		const wrapper = await submit("3d4");
		expect(wrapper.find("#result").text()).toMatch(/^Rolled: \d( \+ \d){2} = \d+$/);
		expect(wrapper.find("input").attributes("aria-invalid")).toBeUndefined();
	});

	it("shows an inline error for invalid notation", async () => {
		const wrapper = await submit("2d7");
		expect(wrapper.find("#result").text()).toContain("Enter dice like 2d12");
		expect(wrapper.find("#result").attributes("role")).toBe("alert");
		expect(wrapper.find("input").attributes("aria-invalid")).toBe("true");
	});

	it("clears the invalid state after a valid roll", async () => {
		const wrapper = await submit("2d7");
		await wrapper.find("input").setValue("d20");
		await wrapper.find("form").trigger("submit");
		expect(wrapper.find("input").attributes("aria-invalid")).toBeUndefined();
	});

	it("ignores empty input", async () => {
		const wrapper = await submit("  ");
		expect(wrapper.find("#result").text()).toBe("");
	});

	it("rolls when the Roll button is clicked", async () => {
		const wrapper = mount(App, { attachTo: document.body });
		await wrapper.find("input").setValue("d20");
		await wrapper.find("button").trigger("click");
		expect(wrapper.find("#result").text()).toMatch(/^Rolled: \d+$/);
		wrapper.unmount();
	});
});
