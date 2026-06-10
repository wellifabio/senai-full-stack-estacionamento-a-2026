const urlAutomovel = 'http://localhost:3000/automovel';
const urlEstadia = 'http://localhost:3000/estadia';

const automoveis = [];
const estadias = [];

let automovelAtual = null;
let estadiaAtual = null;



carregarAutomoveis();

function carregarAutomoveis() {
    fetch(urlAutomovel + '/listar')
        .then(response => response.json())
        .then(data => {
            automoveis.length = 0;
            automoveis.push(...data);
            listarCardsAutomovel();
        })
        .catch(() => alert('Erro ao conectar com API de automóveis'));
}

function listarCardsAutomovel() {
    const container = document.querySelector('#listaAutomoveis');
    if (!container) return;

    container.innerHTML = '';

    automoveis.forEach(auto => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <h3>${auto.placa}</h3>
            <p>Modelo: ${auto.modelo}</p>
            <p>Marca: ${auto.marca}</p>
            <p>Cor: ${auto.cor}</p>
        `;

        card.onclick = () => abrirAutomovel(auto);

        container.appendChild(card);
    });
}

function abrirAutomovel(auto) {
    automovelAtual = auto;

    tituloAuto.innerText = auto.placa;

    placaEdit.value = auto.placa;
    modeloEdit.value = auto.modelo;
    marcaEdit.value = auto.marca;
    corEdit.value = auto.cor;

    detalhesAuto.classList.remove('oculto');
}

document.querySelector('#formAuto')
?.addEventListener('submit', function (e) {
    e.preventDefault();

const novoAuto = {
    placa: placa.value,
    proprietario: proprietario.value,
    tipo: tipo.value,
    modelo: modelo.value,
    marca: marca.value,
    cor: cor.value,
    ano: Number(ano.value),
    telefone: telefone.value
};

    fetch(urlAutomovel + '/cadastrar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoAuto)
    })
        .then(() => {
            alert('Automóvel cadastrado!');
            modalCarro.classList.add('oculto');
            carregarAutomoveis();
        })
        .catch(() => alert('Erro ao cadastrar automóvel'));
});

function salvarEdicaoAutomovel() {
    const automovelEditado = {
        placa: placaEdit.value,
        modelo: modeloEdit.value,
        marca: marcaEdit.value,
        cor: corEdit.value
    };

    fetch(urlAutomovel + '/atualizar/' + automovelAtual.placa, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(automovelEditado)
    })
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            alert('Automóvel atualizado!');
            detalhesAuto.classList.add('oculto');
            carregarAutomoveis();
        })
        .catch(() => alert('Erro ao editar automóvel'));
}

function excluirAutomovel() {
    if (!confirm('Deseja excluir este automóvel?')) return;

    fetch(urlAutomovel + '/excluir/' + automovelAtual.placa, {
        method: 'DELETE'
    })
        .then(() => {
            alert('Automóvel excluído!');
            detalhesAuto.classList.add('oculto');
            carregarAutomoveis();
        })
        .catch(() => alert('Erro ao excluir automóvel'));
}





carregarEstadias();

function carregarEstadias() {
    fetch(urlEstadia + '/listar')
        .then(response => response.json())
        .then(data => {
            estadias.length = 0;
            estadias.push(...data);
            listarCardsEstadia();
        })
        .catch(() => alert('Erro ao conectar com API de estadias'));
}

function listarCardsEstadia() {
    const container = document.querySelector('#listaEstadias');
    if (!container) return;

    container.innerHTML = '';

    estadias.forEach(estadia => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <h3>${estadia.placa}</h3>
            <p>
                Entrada:
                ${new Date(estadia.entrada).toLocaleString()}
            </p>

            <p>
                Saída:
                ${
                    estadia.saida
                        ? new Date(estadia.saida).toLocaleString()
                        : 'Em aberto'
                }
            </p>

            <p>
                Valor/Hora:
                R$ ${estadia.valorHora ?? 0}
            </p>

            <p>
                Total:
                R$ ${estadia.valorTotal ?? 0}
            </p>
        `;

        card.onclick = () => abrirEstadia(estadia);

        container.appendChild(card);
    });
}

function abrirEstadia(estadia) {
    estadiaAtual = estadia;

    tituloEstadia.innerText =
        'Estadia - ' + estadia.placa;

    placaEditEstadia.value = estadia.placa;

    entradaEdit.value = estadia.entrada
        ? new Date(estadia.entrada)
            .toISOString()
            .slice(0, 16)
        : '';

    saidaEdit.value = estadia.saida
        ? new Date(estadia.saida)
            .toISOString()
            .slice(0, 16)
        : '';

    valorHoraEdit.value =
        estadia.valorHora ?? '';

    valorTotalEdit.value =
        estadia.valorTotal ?? '';

    detalhesEstadia.classList.remove('oculto');
}

document.querySelector('#formEstadia')
?.addEventListener('submit', function (e) {
    e.preventDefault();

    const novaEstadia = {
        placa: placaEstadia.value,
        valorHora:
            Number(valorHora.value) || null,

        saida:
            saida.value || null,

        valorTotal:
            Number(valorTotal.value) || null
    };

    fetch(urlEstadia + '/cadastrar', {
        method: 'POST',
        headers: {
            'Content-Type':
                'application/json'
        },
        body: JSON.stringify(novaEstadia)
    })
        .then(() => {
            alert('Estadia cadastrada!');
            modalEstadia.classList.add('oculto');
            carregarEstadias();
        })
        .catch(() => alert('Erro ao salvar estadia'));
});

function salvarEdicaoEstadia() {
    const estadiaEditada = {
        placa: placaEditEstadia.value,
        entrada: entradaEdit.value,
        saida: saidaEdit.value || null,
        valorHora:
            Number(valorHoraEdit.value)
            || null,

        valorTotal:
            Number(valorTotalEdit.value)
            || null
    };

    fetch(
        urlEstadia +
        '/atualizar/' +
        estadiaAtual.id,
        {
            method: 'PUT',
            headers: {
                'Content-Type':
                    'application/json'
            },
            body: JSON.stringify(
                estadiaEditada
            )
        }
    )
        .then(res => {
            if (!res.ok)
                throw new Error();

            return res.json();
        })
        .then(() => {
            alert('Estadia atualizada!');
            detalhes.classList.add('oculto');
            carregarEstadias();
        })
        .catch(() =>
            alert('Erro ao editar estadia')
        );
}

function excluirEstadia() {
    if (
        !confirm(
            'Deseja excluir esta estadia?'
        )
    ) return;

    fetch(
        urlEstadia +
        '/excluir/' +
        estadiaAtual.id,
        {
            method: 'DELETE'
        }
    )
        .then(() => {
            alert('Estadia excluída!');
            detalhes.classList.add('oculto');
            carregarEstadias();
        })
        .catch(() =>
            alert('Erro ao excluir estadia')
        );
}