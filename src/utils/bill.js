export function addTip(total, percent){
    const result = total + (total * percent) / 100;
    
    console.log(result)

    return result;
}

// addTip (100, 10);

export function formatCurrency(value) {
    const result = "R$ " + value.toFixed(2).replace(".", ",");  

    console.log(result);
    return result;
}

// formatCurrency(99); // Saída: R$ 99,00

export function splitBill(total, people) {
    const result = total / people;

    return result
}


export function getSummary(total, people, percent) {
  const totalWhithTip = addTip(total, percent);

  const individualBill = splitBill(totalWhithTip, people);

//   console.log({ total: totalWhithTip, share: individualBill });

  return {
    total: totalWhithTip,
    share: individualBill,
  };
}
//  getSummary(2000, 4, 10 )


export function getSummary(total, people, percent) {
    const totalWhithTip = addTip(total, percent);
    
    const individualBill = splitBill(totalWhithTip, people)
    
    console.log(totalWhithTip, individualBill)



return{
    total: totalWhithTip,
    share: individualBill
}
}
getSummary(2000, 4, 10 )