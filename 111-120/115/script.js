// 23) Parâmetros padrão — Crie uma função que receba nome e idioma, com valores padrão para ambos. (15 min)

function pessoa(nome = "João", idioma = "Português") {
  return nome + " " + idioma;
}

console.log(pessoa(""));
