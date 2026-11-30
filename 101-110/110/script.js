// 18) Soma de números — Calcule a soma de todos os números de 1 até N. Utilize while. (20 min)

function somaAte(n) {
  let i = 0;
  let total = 0;
  while (i <= n) {
    total += i;
    i++;
  }
  return total;
}

console.log(somaAte(3218));
