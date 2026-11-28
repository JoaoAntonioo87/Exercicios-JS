// 5) Conversão de dados — Receba valores como strings e converta-os para números. Teste Number(), parseInt() e parseFloat(). (15 min)

function converterNumber(str) {
  const num = Number(str);
  const int = Number.parseInt(str);
  const float = Number.parseFloat(str);

  return { num, int, float };
}

console.log(converterNumber("12.1a"));
