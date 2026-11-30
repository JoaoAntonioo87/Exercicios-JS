// 22) Calculadora modular — Crie funções independentes para as quatro operações matemáticas. (20 min)

function calculadora() {
  const soma = (a, b) => a + b;
  const subtracao = (a, b) => a - b;
  const multiplicacao = (a, b) => a * b;
  const divisao = (a, b) => a / b;
  return { soma, subtracao, multiplicacao, divisao };
}

const calc = calculadora();
console.log(calc.multiplicacao(2, 20));
