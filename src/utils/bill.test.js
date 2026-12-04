import { addTip, formatCurrency, getBillError, splitBill } from "./bill";

describe("Função addTip",()=> {
    test("soma 10% de gorjeta sobre uma conta de R$ 100", () => {
  expect(addTip(100, 10)).toBe(110);
})

test("soma 15% de gorjeta sobre uma conta de R$ 100", () => {
  expect(addTip(80, 15)).toBe(92);
})});


describe("Função formatCurrency",()=>{
    test("Testa a função do formatCurrency no valor exato de R$ 10",()=>{
        expect(formatCurrency(10)).toBe("R$ 10,00");
    })
    
    test("Testa a função do formatCurrency no valor exato de R$ 9,50",()=>{
        expect(formatCurrency(9.5)).toBe("R$ 9,50");
    })

    test("Testa a função do formatCurrency no valor exato de R$ 1234,50",()=>{
        expect(formatCurrency(1234.5)).toBe("R$ 1234,50");
    })
})


describe("Função splitBill", () => {
    test("Divide 100 para 3 pessoas", () => {
        expect(splitBill(100, 3)).toBeCloseTo(33.33);
    });
});

describe("Função getBillError", ()=>{

    test ("pede o valor quando a conte é zero",()=>{
    expect(getBillError(0, 2)).toBe("Informe o valor da conta");

})
 
test ("retorna vazio quando está tudo certo",()=>{
    expect(getBillError(10, 2)).toBe("");

})

 test ("pede pelo menos uma pessoa",()=>{
    expect(getBillError(500, 0)).toBe("Informe pelo menos 1 pessoa");

})

})
