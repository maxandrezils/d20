import { describe, expect, it } from "vitest";
import { INVALID_NOTATION_MESSAGE, rollDice } from "../lib/roll";

describe("rollDice", () => {
    it("rolls a single die", () => {
        expect(rollDice("d20", () => 0)).toMatchObject({
            ok: true,
            total: 1,
            message: "Rolled: 1",
        });
    });

    it("rolls multiple dice and sums them", () => {
        expect(rollDice("3d4", () => 0.999999)).toMatchObject({
            ok: true,
            rolls: [4, 4, 4],
            total: 12,
            message: "Rolled: 4 + 4 + 4 = 12",
        });
    });

    it("rejects invalid notation", () => {
        for (const value of [
            "",
            "0",
            "7",
            "2.5",
            "abc",
            "0d6",
            "101d6",
            "2d7",
            "2x6",
        ]) {
            expect(rollDice(value)).toEqual({
                ok: false,
                error: INVALID_NOTATION_MESSAGE,
            });
        }
    });
});
