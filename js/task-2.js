'use strict';



function getShippingMessage(country, price, deliveryFee) {
  const total = price + deliveryFee ;
  return `Country: ${deliveryFee}, Total:${total}`;
}

console.log(getShippingMessage("Japan", 500, 25 ));
console.log(getShippingMessage("Australia", 350, 60));
console.log(getShippingMessage("USA", 700, 20));