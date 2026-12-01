// Array para guardar o histórico de todos os cálculos
let historico = [];

function mostrarHistorico() {
  let div = document.getElementById("historico");
  div.innerHTML = "";
  for (let i = 0; i < historico.length; i++) {
    let item = historico[i];
    div.innerHTML += "<p>" + item.tipo + ": " + item.resultado + "</p>";
  }
}

function calcularDesconto() {
  let preco = Number(document.getElementById("preco").value);
  let desconto = Number(document.getElementById("desconto").value);
  let valorDesconto = preco * (desconto / 100);
  let precoFinal = preco - valorDesconto;

  // Objeto com os dados do cálculo
  let calculo = {
    tipo: "Desconto",
    resultado: "Preço final: R$ " + precoFinal.toFixed(2)
  };
  historico.push(calculo);
  document.getElementById("resultadoDesconto").innerHTML = calculo.resultado;
  mostrarHistorico();
}

function calcularParcelas() {
  let total = Number(document.getElementById("totalParcelas").value);
  let parcelas = Number(document.getElementById("numParcelas").value);
  let valorParcela = total / parcelas;

  let calculo = {
    tipo: "Parcelas",
    resultado: "Cada parcela: R$ " + valorParcela.toFixed(2)
  };
  historico.push(calculo);
  document.getElementById("resultadoParcelas").innerHTML = calculo.resultado;
  mostrarHistorico();
}

function simularInvestimento() {
  let inicial = Number(document.getElementById("valorInicial").value);
  let aporte = Number(document.getElementById("aporte").value);
  let taxa = Number(document.getElementById("taxa").value);
  let meses = Number(document.getElementById("meses").value);

  let saldo = inicial;
  for (let i = 0; i < meses; i++) {
    saldo = saldo + aporte;
    saldo = saldo + (saldo * taxa / 100);
  }

  let calculo = {
    tipo: "Investimento",
    resultado: "Valor final: R$ " + saldo.toFixed(2)
  };
  historico.push(calculo);
  document.getElementById("resultadoInvestimento").innerHTML = calculo.resultado;
  mostrarHistorico();
}

function dividirDespesas() {
  let d1 = Number(document.getElementById("despesa1").value);
  let d2 = Number(document.getElementById("despesa2").value);
  let d3 = Number(document.getElementById("despesa3").value);
  let pessoas = Number(document.getElementById("numPessoas").value);

  // Array com as despesas para somar
  let despesas = [d1, d2, d3];
  let total = despesas[0] + despesas[1] + despesas[2];
  let porPessoa = total / pessoas;

  let calculo = {
    tipo: "Divisor",
    resultado: "Total: R$ " + total.toFixed(2) + " - Cada um paga: R$ " + porPessoa.toFixed(2)
  };
  historico.push(calculo);
  document.getElementById("resultadoDivisor").innerHTML = calculo.resultado;
  mostrarHistorico();
}
