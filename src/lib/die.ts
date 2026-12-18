import type { Die } from "@/interfaces/die.interface";

export function createDie(sides: number, random: () => number = Math.random): Die {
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
