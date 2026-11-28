// 3) Conversor de temperatura — Converta Celsius para Fahrenheit e Fahrenheit para Celsius. (15 min)

function converterTemperatura(temp) {
  function converterParaC(temp) {
    const C = ((temp - 32) * 5) / 9;
    return C;
  }

  function converterParaF(temp) {
    const F = temp * 1.8 + 32;
    return F;
  }

  return { converterParaC, converterParaF };
}

const conv1 = converterTemperatura();

console.log(conv1.converterParaC(68));
