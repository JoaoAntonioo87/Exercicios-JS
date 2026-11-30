// 8) Operadores lógicos — Crie expressões utilizando &&, || e ! para verificar diferentes condições. (15 min)

const idade = 22;
const maiorIdade = 18;
const pais = "Brasil";

if (idade > maiorIdade && pais === "Brasil") {
  console.log("Pode beber");
} else if (idade < maiorIdade || pais != "Brasil") {
  console.log("Não pode beber");
}
