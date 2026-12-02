import addTip from "./bill";

test("soma 10% de gorjeta sobre uma conta de R$ 100", () => {
  expect(addTip(100, 10)).toBe(110);
});
