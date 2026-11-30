// 15) Aprovado ou reprovado — Receba três notas, calcule a média e determine a situação do aluno. (15 min)

function notaFinal(notas) {
  const notaFinal = notas.reduce((acc, cur) => {
    return acc + cur;
  });
  const media = notaFinal / 3;
  return media >= 7 ? "Aprovado" : "Reprovado";
}

console.log(notaFinal([5, 9, 9]));
