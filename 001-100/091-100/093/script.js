// 1) Informações pessoais — Crie variáveis para armazenar nome, idade, profissão e cidade. Exiba uma frase com essas informações. (10 min)

// const nome = "João";
// const idade = 22;
// const profissao = "RH";
// const cidade = "Curitiba";

const [nome, idade, profissao, cidade] = ["João", 22, "RH", "Curitiba"];

console.log(
  `Nome: ${nome};\nIdade: ${idade};\nProfissão: ${profissao};\nCidade: ${cidade};`,
);
