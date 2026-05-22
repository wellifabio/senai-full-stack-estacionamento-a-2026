const API = "http://localhost:3000";

function irParaEstadia() {
  window.location.href = "estadia.html";
}

function irParaAutomoveis() {
  window.location.href = "automoveis.html";
}

async function cadastrarAuto() {
  const data = {
    placa: document.getElementById("placa").value.trim(),
    proprietario: document.getElementById("proprietario").value.trim(),
    modelo: document.getElementById("modelo").value.trim(),
    marca: document.getElementById("marca").value.trim(),
    telefone: document.getElementById("telefone").value.trim(),
    tipo: "carro"
  };

  await fetch(`${API}/automovel/cadastrar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  listarAutos();
}

async function listarAutos() {
  const res = await fetch(`${API}/automovel/listar`);
  const data = await res.json();

  const tbody = document.getElementById("listaAutomoveis");

  tbody.innerHTML = data.map(a => `
    <tr>
      <td>${a.placa}</td>
      <td>${a.proprietario}</td>
      <td>${a.modelo}</td>
      <td>${a.marca}</td>
      <td>${a.telefone}</td>
    </tr>
  `).join("");
}

async function cadastrarEstadia() {
  const data = {
    automovelPlaca: document.getElementById("automovelPlaca").value.trim(),
    valorHora: Number(document.getElementById("valorHora").value)
  };

  await fetch(`${API}/estadia/cadastrar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  listarEstadias();
}

async function listarEstadias() {
  const res = await fetch(`${API}/estadia/listar`);
  const data = await res.json();

  const tbody = document.getElementById("listaEstadias");
  const abertas = data.filter(e => e.saida === null);

  const finalizadas = data
    .filter(e => e.saida !== null)
    .sort((a, b) => new Date(b.saida) - new Date(a.saida))
    .slice(0, 10);

  const abertasHTML = abertas.map(e => `
    <tr>
      <td>${e.automovelPlaca}</td>
      <td>R$ ${e.valorHora}</td>
      <td>${new Date(e.entrada).toLocaleString()}</td>
      <td>Em andamento</td>
      <td>Em andamento</td>
      <td>
        <button data-id="${e.id}" data-placa="${e.automovelPlaca}">
          Finalizar
        </button>
      </td>
    </tr>
  `).join("");

  const finalizadasHTML = finalizadas.map(e => `
    <tr>
      <td>${e.automovelPlaca}</td>
      <td>R$ ${e.valorHora}</td>
      <td>${new Date(e.entrada).toLocaleString()}</td>
      <td>Finalizada</td>
      <td>R$ ${Number(e.valorTotal || 0).toFixed(2)}</td>
      <td>-</td>
    </tr>
  `).join("");

  tbody.innerHTML = abertasHTML + finalizadasHTML;
}


async function finalizarEstadia(id, placa) {
  try {
    await fetch(`${API}/estadia/atualizar/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        automovelPlaca: placa
      })
    });

    listarEstadias();
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener("click", (event) => {
  const btn = event.target.closest("button");

  if (!btn || !btn.dataset.id) return;

  finalizarEstadia(btn.dataset.id, btn.dataset.placa);
});

document.addEventListener("DOMContentLoaded", () => {
  listarEstadias();
});