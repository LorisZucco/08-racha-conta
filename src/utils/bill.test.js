import addTip from "./bill";

describe("Função addTip",()=> {
    test("soma 10% de gorjeta sobre uma conta de R$ 100", () => {
  expect(addTip(100, 10)).toBe(110);
})

test("soma 15% de gorjeta sobre uma conta de R$ 100", () => {
  expect(addTip(80, 15)).toBe(92);
})});
