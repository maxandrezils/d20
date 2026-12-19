import { createDie, DND_DICE, MAX_DICE_COUNT, parseDiceNotation } from "./die";

export const INVALID_NOTATION_MESSAGE = `Enter dice like 2d12 (1-${MAX_DICE_COUNT} dice; sides: ${DND_DICE.join(", ")})`;

export type RollResult =
    | { ok: true; rolls: number[]; total: number; message: string }
    | { ok: false; error: string };

export function rollDice(
    input: string,
    random: () => number = Math.random,
): RollResult {
    const parsed = parseDiceNotation(input);
    if (!parsed) return { ok: false, error: INVALID_NOTATION_MESSAGE };
    const die = createDie(parsed.sides, random);
    const rolls = Array.from({ length: parsed.count }, () => die.roll());
    const total = rolls.reduce((sum, value) => sum + value, 0);
    const message =
        rolls.length === 1
            ? `Rolled: ${total}`
            : `Rolled: ${rolls.join(" + ")} = ${total}`;
    return { ok: true, rolls, total, message };
}
