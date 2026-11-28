import { describe, it, expect } from "vitest";
import { formatCents } from "./format";

describe('formatCents', () => {
    it("formats whole dollars", () => {
        expect(formatCents(500)).toBe("$5.00");
    });

    it("formats cents with padding", () => {
        expect(formatCents(7)).toBe("$0.07");
    });

    it("formats zero", () => {
        expect(formatCents(0)).toBe("$0.00");
    });
});
