const campoFrase = document.getElementById("frase");
const areaDiagnostico = document.getElementById("diagnostico");
const listaDiagnostico = document.getElementById("lista-diagnostico");
const areaVersao = document.getElementById("area-versao");
const textoVersao = document.getElementById("texto-versao");
const nomeEstilo = document.getElementById("nome-estilo");
const historicoElemento = document.getElementById("historico");

let versaoAtual = null;
let historico = [];

async function enviarJSON(url, dados) {
  const resposta = await fetch(url, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(dados)
  });
  const resultado = await resposta.json();
  if (!resposta.ok) throw new Error(resultado.erro || "Ocorreu um erro.");
  return resultado;
}

document.getElementById("analisar").addEventListener("click", async () => {
  const frase = campoFrase.value.trim();
  if (!frase) return alert("Digite uma frase primeiro.");
  try {
    const dados = await enviarJSON("/api/analisar", {frase});
    listaDiagnostico.replaceChildren();
    if (dados.diagnostico.length === 0) {
      listaDiagnostico.textContent = "Não encontramos expressões cadastradas nesta frase. Isso não significa que ela não possa ser aprimorada.";
    } else {
      dados.diagnostico.forEach(item => {
        const bloco = document.createElement("article");
        bloco.className = "diagnostico-item";
        const titulo = document.createElement("strong");
        titulo.textContent = item.expressao;
        const categoria = document.createElement("small");
        categoria.textContent = item.categoria;
        const nota = document.createElement("p");
        nota.textContent = item.observacao;
        const alternativas = document.createElement("p");
        alternativas.className = "alternativas";
        alternativas.textContent = "Alternativas cadastradas: " + Object.values(item.alternativas).filter(Boolean).join(" · ");
        bloco.append(titulo, categoria, nota, alternativas);
        listaDiagnostico.append(bloco);
      });
    }
    areaDiagnostico.classList.remove("escondido");
  } catch (erro) { alert(erro.message); }
});

document.querySelectorAll(".estilo").forEach(botao => {
  botao.addEventListener("click", async () => {
    const frase = campoFrase.value.trim();
    if (!frase) return alert("Digite uma frase antes de escolher um estilo.");
    try {
      const dados = await enviarJSON("/api/transformar", {
        frase,
        estilo: botao.dataset.estilo
      });
      versaoAtual = {frase: dados.frase, estilo: dados.estilo};
      textoVersao.textContent = dados.frase;
      nomeEstilo.textContent = dados.estilo;
      areaVersao.classList.remove("escondido");
    } catch (erro) { alert(erro.message); }
  });
});

document.getElementById("manter").addEventListener("click", () => {
  if (!versaoAtual) return;
  historico.push({...versaoAtual, data: new Date().toLocaleString("pt-BR")});
  campoFrase.value = versaoAtual.frase;
  atualizarHistorico();
  areaVersao.classList.add("escondido");
  versaoAtual = null;
});

document.getElementById("continuar").addEventListener("click", () => {
  // A frase atual permanece no campo; o usuário pode escolher outro estilo.
  if (versaoAtual) campoFrase.value = versaoAtual.frase;
  areaVersao.classList.add("escondido");
  versaoAtual = null;
  campoFrase.focus();
});

document.getElementById("limpar").addEventListener("click", () => {
  campoFrase.value = "";
  areaDiagnostico.classList.add("escondido");
  areaVersao.classList.add("escondido");
  campoFrase.focus();
});

document.getElementById("limpar-historico").addEventListener("click", () => {
  historico = [];
  atualizarHistorico();
});

function atualizarHistorico() {
  historicoElemento.replaceChildren();
  if (historico.length === 0) {
    const vazio = document.createElement("p");
    vazio.className = "vazio";
    vazio.textContent = "Suas versões aparecerão aqui.";
    historicoElemento.append(vazio);
    return;
  }
  historico.forEach((item, indice) => {
    const bloco = document.createElement("article");
    bloco.className = "versao-historico";
    const meta = document.createElement("small");
    meta.textContent = `Versão ${indice + 1} · ${item.estilo} · ${item.data}`;
    const frase = document.createElement("p");
    frase.textContent = item.frase;
    const restaurar = document.createElement("button");
    restaurar.className = "botao discreto";
    restaurar.textContent = "Retomar esta versão";
    restaurar.addEventListener("click", () => {
      campoFrase.value = item.frase;
      campoFrase.focus();
    });
    bloco.append(meta, frase, restaurar);
    historicoElemento.append(bloco);
  });
}
