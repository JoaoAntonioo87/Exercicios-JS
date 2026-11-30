// 12) Maior número — Receba três números e identifique o maior deles. (15 min)

function maior(numeros) {
  const maior = Math.max(...numeros);
  return maior;
}

console.log(maior([1, 20, 3]));
