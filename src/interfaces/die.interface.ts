export interface Die {
    /** Number of sides on the die. */
    sides: number;
    /** Rolls the die, returning a value between 1 and `sides` inclusive. */
    roll(): number;
}
