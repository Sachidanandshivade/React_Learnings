import Sum from "../Sum.js";

test("sum function should calculate the sum of two numbers", () => {
    const result = Sum(3,4);

    expect(result).toBe(7);
});