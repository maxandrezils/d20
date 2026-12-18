import { describe, expect, it } from "vitest";
import { createDie } from "../lib/die";

describe("createDie", () => {
    it("rolls between 1 and sides inclusive", () => {
        expect(createDie(6, () => 0).roll()).toBe(1);
        expect(createDie(6, () => 0.999999).roll()).toBe(6);
    });

    it("rejects invalid sides", () => {
        expect(() => createDie(0)).toThrow(RangeError);
        expect(() => createDie(2.5)).toThrow(RangeError);
    });
});
