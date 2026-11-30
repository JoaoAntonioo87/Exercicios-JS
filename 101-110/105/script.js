// 13) Classificação de idade — Classifique uma pessoa como criança, adolescente, adulto ou idoso. (15 min)

function classificarIdade(idade) {
  if (idade >= 60) return "Idoso";
  else if (idade >= 18) return "Adulto";
  else if (idade >= 15) return "Adolecente";
  else return "Criança";
}

console.log(classificarIdade(7));
