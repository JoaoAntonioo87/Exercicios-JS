// 7) Desconto de produto — Receba o preço e a porcentagem de desconto e calcule o preço final. (15 min)

function desconto(preco, porcentagem) {
  return preco - preco * porcentagem;
}

console.log(desconto(100, 0.25));
