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
// === ETAPA 1 - Requisitos que faltavam ===

// Função com parâmetros e retorno - Desconto
function calcularPrecoFinal(preco, percentual) {
  let economizado = preco * percentual / 100;
  return preco - economizado;
}

// Função com parâmetros e retorno - Parcela
function calcularParcela(valorTotal, quantidade) {
  if (quantidade <= 0) {
    return 0;
  } else {
    return valorTotal / quantidade;
  }
}

// Exemplo com do...while e switch - Menu Etapa 1
function iniciarCentralEtapa1() {
  let opcao = prompt("CENTRAL DE UTILIDADES\n1-Desconto\n2-Parcelas\n3-Investimento\n4-Despesas\nDigite 1 a 4:");
  switch(opcao) {
    case "1":
      let p = Number(prompt("Preço:"));
      let d = Number(prompt("Desconto %:"));
      if (p <= 0 || d < 0 || d > 100) {
        alert("Dados inválidos!");
      } else {
        alert("Preço final: R$ " + calcularPrecoFinal(p, d).toFixed(2));
      }
      break;
    case "2":
      let v = Number(prompt("Valor total:"));
      let q = Number(prompt("Parcelas:"));
      if (q <= 0) { alert("Parcelas inválidas!"); }
      else { alert("Cada parcela: R$ " + calcularParcela(v, q).toFixed(2)); }
      break;
    case "4":
      let total = 0; let valor;
      do {
        valor = Number(prompt("Despesa (0 para encerrar):"));
        if (valor > 0) { total += valor; }
      } while (valor !== 0);
      let pessoas = Number(prompt("Quantas pessoas?"));
      if (pessoas <= 0) { alert("Pessoas inválidas!"); }
      else { alert("Total: R$ " + total + " - Cada um: R$ " + (total/pessoas).toFixed(2)); }
      break;
    default:
      alert("Opção inválida!");
      break;
  }
}
