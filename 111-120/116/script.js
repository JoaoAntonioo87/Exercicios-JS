// 24) Arrow Functions — Reescreva cinco funções tradicionais utilizando arrow functions. (15 min)

const pessoa = (nome = "João", idioma = "Português") => nome + " " + idioma;

// function pessoa(nome = "João", idioma = "Português") {
//   return nome + " " + idioma;
// }

const saudacao = (nome) => `Olá ${nome}, seja bem-vindo(a)`;

// function saudacao(nome) {
//   return `Olá ${nome}, seja bem-vindo(a)`;
// }

const somaAte = (n) => {
  let i = 0;
  let total = 0;
  while (i <= n) {
    total += i;
    i++;
  }
  return total;
};

// function somaAte(n) {
//   let i = 0;
//   let total = 0;
//   while (i <= n) {
//     total += i;
//     i++;
//   }
//   return total;
// }

const tabuada = (n) => {
  for (let i = 0; i <= 10; i++) {
    console.log(`${i} x ${n} = ${i * n}`);
  }
  return;
};

// function tabuada(n) {
//   for (let i = 0; i <= 10; i++) {
//     console.log(`${i} x ${n} = ${i * n}`);
//   }
//   return;
// }

const notaFinal = (notas) => {
  const notaFinal = notas.reduce((acc, cur) => {
    return acc + cur;
  });
  const media = notaFinal / 3;
  return media >= 7 ? "Aprovado" : "Reprovado";
};

// function notaFinal(notas) {
//   const notaFinal = notas.reduce((acc, cur) => {
//     return acc + cur;
//   });
//   const media = notaFinal / 3;
//   return media >= 7 ? "Aprovado" : "Reprovado";
// }
