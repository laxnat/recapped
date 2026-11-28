import { describe, it, expect } from "vitest";
import { groupBy } from "./group";

describe("groupBy", () => {
    it("groups items by key function", () => {
        const items = [
            { kind: "earn", amount: 100 },
            { kind: "spend", amount: 50 },
            { kind: "earn", amount: 200 },
        ];
        const result = groupBy(items, (i) => i.kind);
        expect(result).toEqual({
            earn: [
                { kind: "earn", amount: 100 },
                { kind: "earn", amount: 200 },
            ],
            spend: [{ kind: "spend", amount: 50 }],
        });
    });

    it("returns empty object for empty array", () => {
        expect(groupBy([], () => "key")).toEqual({});
    });
});