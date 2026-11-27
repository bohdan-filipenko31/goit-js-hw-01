'use strict'; 


function makeTransaction(quantity, pricePerDroid) {
  const total = quantity * pricePerDroid ;
  const result = `quantity: ${total}` ;

  return result;
}

console.log(makeTransaction(3, 450));
console.log(makeTransaction(9, 345));
console.log(makeTransaction(10,124))