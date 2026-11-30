// 20) FizzBuzz — Exiba números de 1 a 100. Múltiplos de 3 devem exibir Fizz, de 5 Buzz e de ambos FizzBuzz. (25 min)

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
  else if (i % 5 === 0) console.log("Buzz");
  else if (i % 3 === 0) console.log("Fizz");
  else console.log(i);
}
