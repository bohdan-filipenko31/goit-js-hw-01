'use strict';

function getElementWidth(content, padding, border) {
  const solve = (content + padding) * 2 + (border * 2);

  return solve;
}

console.log(getElementWidth(24, 53, 20));
console.log(getElementWidth(40, 21, 72));
console.log(getElementWidth(30, 83, 35));