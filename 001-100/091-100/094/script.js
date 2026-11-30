// 2) Calculadora básica — Receba dois números e execute adição, subtração, multiplicação e divisão. (15 min)

function calculadora() {
  function soma(a, b) {
    return a + b;
  }

  function subtracao(a, b) {
    return a - b;
  }

  function multiplicacao(a, b) {
    return a * b;
  }
  function divisao(a, b) {
    return a / b;
  }

  return { soma, subtracao, multiplicacao, divisao };
}

const calc1 = calculadora();

console.log(calc1.divisao(1, 2));
