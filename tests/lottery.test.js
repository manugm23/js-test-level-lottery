import { expect, describe, test, vi } from "vitest";

vi.mock("../src/scripts/random.js", () => ({
    random1to10: vi.fn(() => 7)
}));

import { lottery } from "../src/scripts/lottery.js";

describe('lottery feature tests', () => {
    test('returns win when user number equals random number', () => {
        const result = lottery(7);

        expect(result).toEqual({
            message: "Ganaste",
            data: {
                userNumber: 7,
                randomNumber: 7
            }
        });
        expect(result.data.userNumber).toBe(7);
        expect(result.data.randomNumber).toBe(7);
        expect(result.message).toBe("Ganaste");
    });

    test.todo('returns lose when user number is different from random number');
    test.todo('returns error when input is not a number');
    test.todo('returns error when number is outside valid range');
});
