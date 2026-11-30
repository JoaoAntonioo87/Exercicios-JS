// 14) Calculadora com switch — Crie uma calculadora que receba uma operação e dois números. Utilize switch. (20 min)

function calculadoraSwithc(op, n1, n2) {
  switch (op) {
    case "soma":
      return n1 + n2;
    case "subtração":
      return n1 - n2;
    case "divisão":
      return n1 / n2;
    case "multiplicação":
      return n1 * n2;
    default:
      return "Operação não identificada";
  }
}

console.log(calculadoraSwithc("sasa", 1, 3));
