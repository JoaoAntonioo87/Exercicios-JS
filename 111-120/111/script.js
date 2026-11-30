// 19) Números primos — Verifique se um número informado é primo. (25 min)

function numeroPrimo(n) {
  if (
    (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0 && n % 7 !== 0) ||
    n === 2 ||
    n === 3 ||
    n === 5 ||
    n === 7 ||
    n === 9
  )
    return "Primo";
  else return "Composto";
}

console.log(numeroPrimo(11));

console.log(4 % 2);
console.log(4 % 3);
console.log(4 % 5);
console.log(4 % 7);
