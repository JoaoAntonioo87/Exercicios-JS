// 25) Função de validação — Crie uma função que verifique se um e-mail contém uma estrutura básica válida. (20 min)

function checkMail(mail) {
  const headers = Object.keys(mail);
  if (
    headers.includes("header") &&
    headers.includes("body") &&
    headers.includes("signature")
  )
    return "Valid  mail";
  else return "Missing parts";
}

const mail = {
  header: "Para fulano",
  body: "Boa tarde fulano, segue boleto",
  signature: "Ass. Siclano",
};

console.log(checkMail(mail));
