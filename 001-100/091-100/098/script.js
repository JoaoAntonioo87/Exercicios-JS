// 6) Calculadora de IMC — Receba peso e altura e calcule o IMC. (15 min)

function calcIMC(peso, altura) {
  const imc = peso / (altura * altura);
  return imc;
}

console.log(calcIMC(65, 1.8));
