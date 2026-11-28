// 9) Comparação de valores — Teste ==, ===, != e !== com diferentes tipos de dados. Explique os resultados. (20 min)

const a = 9;
const b = "9";

console.log(a == b); // Converteu a string para número
console.log(a === b); // Não converteu string para número
console.log(a != b); // Verificou se são diferentes, mas converteu a string para número
console.log(a !== b); // Verificou se são diferentes e não converteu para número.
