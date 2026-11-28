// 10) Validador de números — Receba um valor e verifique se ele é um número válido, inteiro, decimal, NaN ou infinito. (20 min)

function validar() {
  function validarNaN(n) {
    if (Number.isNaN(Number(n))) return "É NaN";
    else return "É válido";
  }

  function validarInteiro(n) {
    if (Number.isInteger(Number(n))) return "É inteiro";
    else return "É decimal";
  }

  function validarInfinito(n) {
    if (!Number.isFinite(Number(n))) return "É infinito";
    else return "É finito";
  }

  return { validarNaN, validarInteiro, validarInfinito };
}

const validador = validar();

console.log(validador.validarInfinito("1.2"));
