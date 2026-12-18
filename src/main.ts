import "@picocss/pico/css/pico.min.css";
import { createApp } from "vue";
import App from "./App.vue";
import { createDie, DND_DICE, MAX_DICE_COUNT, parseDiceNotation } from "./lib/die";

createApp(App).mount("#app");

const input = document.querySelector<HTMLInputElement>("#app input");
const button = document.querySelector<HTMLButtonElement>("#app button");
const result = document.querySelector<HTMLElement>("#result");

function rollDie() {
	if (!input || input.value.trim() === "") return;
	const parsed = parseDiceNotation(input.value);
	if (!parsed) {
		input.setAttribute("aria-invalid", "true");
		if (result) {
			result.textContent = `Enter dice like 2d12 (1-${MAX_DICE_COUNT} dice; sides: ${DND_DICE.join(", ")})`;
		}
		return;
	}
	input.removeAttribute("aria-invalid");
	const die = createDie(parsed.sides);
	const rolls = Array.from({ length: parsed.count }, () => die.roll());
	const total = rolls.reduce((sum, value) => sum + value, 0);
	if (result) {
		result.textContent =
			rolls.length === 1 ? `Rolled: ${total}` : `Rolled: ${rolls.join(" + ")} = ${total}`;
	}
}

input?.addEventListener("keydown", (event) => {
	if (event.key === "Enter") rollDie();
});
button?.addEventListener("click", rollDie);
