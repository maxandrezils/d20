import type { Die } from "@/interfaces/die.interface";

export function createDie(
    sides: number,
    random: () => number = Math.random,
): Die {
    if (!Number.isInteger(sides) || sides < 1) {
        throw new RangeError("sides must be a positive integer");
    }
    return {
        sides,
        roll: () => Math.floor(random() * sides) + 1,
    };
}

export const DND_DICE = [4, 6, 8, 10, 12, 20, 100] as const;

export function isDndDie(sides: number): boolean {
    return (DND_DICE as readonly number[]).includes(sides);
}

export const MAX_DICE_COUNT = 100;

export function parseDiceNotation(
    input: string,
): { count: number; sides: number } | null {
    const match = /^(?:(\d+)?d)?(\d+)$/i.exec(input.trim().replace(/\s+/g, ""));
    if (!match) return null;
    const count = match[1] === undefined ? 1 : Number(match[1]);
    const sides = Number(match[2]);
    if (count < 1 || count > MAX_DICE_COUNT || !isDndDie(sides)) return null;
    return { count, sides };
}
