const campoNumeros = document.getElementById("numeros");
const btnCalcular = document.getElementById("btnCalcular");
const btnLimpar = document.getElementById("btnLimpar");
const saida = document.getElementById("saida");

function somarNumeros(lista) {
  let soma = 0;

  for (let i = 0; i < lista.length; i++) {
    soma += lista[i];
  }

  return soma;
}

function calcularSomatorio() {
  const entrada = campoNumeros.value.trim();

  if (entrada === "") {
    saida.textContent = "Por favor, digite pelo menos um número.";
    return;
  }

  const partes = entrada.split(",");
  const numeros = [];

  for (let i = 0; i < partes.length; i++) {
    const numero = Number(partes[i].trim());

    if (isNaN(numero)) {
      saida.textContent = `Valor inválido encontrado: "${partes[i].trim()}".`;
      return;
    }

    numeros.push(numero);
  }

  const resultado = somarNumeros(numeros);
  saida.textContent = `A soma dos números informados é: ${resultado}`;
}

function limparCampos() {
  campoNumeros.value = "";
  saida.textContent = "A soma aparecerá aqui.";
  campoNumeros.focus();
}

btnCalcular.addEventListener("click", calcularSomatorio);
btnLimpar.addEventListener("click", limparCampos);