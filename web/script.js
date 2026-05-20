const API = 'http://localhost:3000'

/* NAVEGAÇÃO */

function showSection(id) {

    document.querySelectorAll('section')
        .forEach(section => section.classList.remove('active'))

    document.querySelectorAll('nav button')
        .forEach(button => button.classList.remove('active'))

    document.getElementById(id)
        .classList.add('active')

    event.target.classList.add('active')

    if (id === 'veiculos') {
        carregarVeiculos()
    }

    if (id === 'estadias') {
        carregarVeiculosSelect()
        carregarEstadias()
    }
}

/* MENSAGENS */

function showMsg(elementId, texto, tipo) {

    const element = document.getElementById(elementId)

    element.innerHTML = `
        <div class="msg msg-${tipo}">
            ${texto}
        </div>
    `

    setTimeout(() => {
        element.innerHTML = ''
    }, 3000)
}

/* FORMATAR DATA */

function formatarData(data) {

    if (!data) return '—'

    return new Date(data).toLocaleString('pt-BR')
}

/* =========================
   VEÍCULOS
========================= */

async function carregarVeiculos() {

    try {

        const response = await fetch(`${API}/automovel/veiculos`)
        const veiculos = await response.json()

        const tabela = document.getElementById('tabela-veiculos')

        tabela.innerHTML = veiculos.map(veiculo => `

            <tr>
                <td>
                    <strong>${veiculo.placa}</strong>
                </td>

                <td>${veiculo.modelo}</td>

                <td>${veiculo.cor || '—'}</td>

                <td>${veiculo.ano || '—'}</td>

                <td>
                    <button 
                        class="btn btn-warning"
                        onclick="editarVeiculo(
                            '${veiculo.placa}',
                            '${veiculo.modelo}',
                            '${veiculo.cor || ''}',
                            '${veiculo.ano || ''}'
                        )"
                    >
                        Editar
                    </button>

                    <button
                        class="btn btn-danger"
                        onclick="deletarVeiculo('${veiculo.placa}')"
                    >
                        Excluir
                    </button>
                </td>
            </tr>

        `).join('')

    } catch (error) {

        showMsg(
            'msg-veiculo',
            'Erro ao carregar veículos.',
            'error'
        )
    }
}

/* SELECT ESTADIAS */

async function carregarVeiculosSelect() {

    try {

        const response = await fetch(`${API}/automovel/veiculos`)
        const veiculos = await response.json()

        const select = document.getElementById('e-veiculoId')

        select.innerHTML = `
            <option value="">Selecione...</option>
        `

        select.innerHTML += veiculos.map(veiculo => `
            <option value="${veiculo.placa}">
                ${veiculo.placa} - ${veiculo.modelo}
            </option>
        `).join('')

    } catch (error) {

        showMsg(
            'msg-estadia',
            'Erro ao carregar veículos.',
            'error'
        )
    }
}

/* EDITAR VEÍCULO */

function editarVeiculo(placa, modelo, cor, ano) {

    document.getElementById('v-id').value = placa

    document.getElementById('v-placa').value = placa
    document.getElementById('v-modelo').value = modelo
    document.getElementById('v-cor').value = cor
    document.getElementById('v-ano').value = ano

    document.getElementById('form-veiculo-titulo')
        .textContent = 'Editar Veículo'
}

/* CANCELAR */

function cancelarVeiculo() {

    document.getElementById('v-id').value = ''

    document.getElementById('v-placa').value = ''
    document.getElementById('v-modelo').value = ''
    document.getElementById('v-cor').value = ''
    document.getElementById('v-ano').value = ''

    document.getElementById('form-veiculo-titulo')
        .textContent = 'Cadastrar Veículo'
}

/* SALVAR */

async function salvarVeiculo() {

    const placaOriginal = document.getElementById('v-id').value

    const body = {

        placa: document.getElementById('v-placa').value,
        modelo: document.getElementById('v-modelo').value,
        cor: document.getElementById('v-cor').value,

        ano: document.getElementById('v-ano').value
            ? Number(document.getElementById('v-ano').value)
            : null
    }

    if (!body.placa || !body.modelo) {

        return showMsg(
            'msg-veiculo',
            'Placa e modelo são obrigatórios.',
            'error'
        )
    }

    const url = placaOriginal
        ? `${API}/automovel/veiculos/${placaOriginal}`
        : `${API}/automovel/veiculos`

    const method = placaOriginal ? 'PUT' : 'POST'

    try {

        const response = await fetch(url, {

            method,

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(body)
        })

        if (response.ok) {

            showMsg(
                'msg-veiculo',
                placaOriginal
                    ? 'Veículo atualizado com sucesso.'
                    : 'Veículo cadastrado com sucesso.',
                'success'
            )

            cancelarVeiculo()
            carregarVeiculos()

        } else {

            const erro = await response.json()

            showMsg(
                'msg-veiculo',
                erro.erro,
                'error'
            )
        }

    } catch (error) {

        showMsg(
            'msg-veiculo',
            'Erro ao salvar veículo.',
            'error'
        )
    }
}

/* EXCLUIR */

async function deletarVeiculo(placa) {

    const confirmar = confirm(
        'Deseja realmente excluir este veículo?'
    )

    if (!confirmar) return

    try {

        const response = await fetch(
            `${API}/automovel/veiculos/${placa}`,
            {
                method: 'DELETE'
            }
        )

        if (response.ok) {

            showMsg(
                'msg-veiculo',
                'Veículo excluído.',
                'success'
            )

            carregarVeiculos()

        } else {

            const erro = await response.json()

            showMsg(
                'msg-veiculo',
                erro.erro,
                'error'
            )
        }

    } catch (error) {

        showMsg(
            'msg-veiculo',
            'Erro ao excluir veículo.',
            'error'
        )
    }
}

/* =========================
   ESTADIAS
========================= */

async function carregarEstadias() {

    try {

        const response = await fetch(`${API}/estadia/estadias`)
        const estadias = await response.json()

        const tabela = document.getElementById('tabela-estadias')

        tabela.innerHTML = estadias.map(estadia => `

            <tr>

                <td>${estadia.id}</td>

                <td>${estadia.placa}</td>

                <td>${formatarData(estadia.entrada)}</td>

                <td>${formatarData(estadia.saida)}</td>

                <td>
                    ${
                        estadia.valorTotal != null
                        ? `R$ ${estadia.valorTotal.toFixed(2)}`
                        : '—'
                    }
                </td>

                <td>
                    ${
                        estadia.saida
                        ? '<span class="badge badge-green">Finalizada</span>'
                        : '<span class="badge badge-yellow">No pátio</span>'
                    }
                </td>

                <td class="actions">

                    ${
                        !estadia.saida
                        ? `
                            <button
                                class="btn btn-warning"
                                onclick="editarEstadia(${estadia.id})"
                            >
                                Registrar Saída
                            </button>
                        `
                        : ''
                    }

                    <button
                        class="btn btn-danger"
                        onclick="deletarEstadia(${estadia.id})"
                    >
                        Excluir
                    </button>

                </td>

            </tr>

        `).join('')

    } catch (error) {

        showMsg(
            'msg-estadia',
            'Erro ao carregar estadias.',
            'error'
        )
    }
}

/* EDITAR ESTADIA */

function editarEstadia(id) {

    document.getElementById('e-id').value = id

    document.getElementById('e-saida-label')
        .style.display = 'flex'

    document.getElementById('form-estadia-titulo')
        .textContent = 'Registrar Saída'
}

/* CANCELAR */

function cancelarEstadia() {

    document.getElementById('e-id').value = ''

    document.getElementById('e-veiculoId').value = ''

    document.getElementById('e-saida').value = ''

    document.getElementById('e-saida-label')
        .style.display = 'none'

    document.getElementById('form-estadia-titulo')
        .textContent = 'Registrar Entrada'
}

/* SALVAR */

async function salvarEstadia() {

    const id = document.getElementById('e-id').value

    try {

        let response

        /* REGISTRAR ENTRADA */

        if (!id) {

            const placa = document.getElementById('e-veiculoId').value

            if (!placa) {

                return showMsg(
                    'msg-estadia',
                    'Selecione um veículo.',
                    'error'
                )
            }

            response = await fetch(
                `${API}/estadia/estadias`,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify({ placa })
                }
            )

        }

        /* REGISTRAR SAÍDA */

        else {

            const saida = document.getElementById('e-saida').value

            if (!saida) {

                return showMsg(
                    'msg-estadia',
                    'Informe a data de saída.',
                    'error'
                )
            }

            response = await fetch(
                `${API}/estadia/estadias/${id}`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify({ saida })
                }
            )
        }

        if (response.ok) {

            showMsg(
                'msg-estadia',
                id
                    ? 'Saída registrada com sucesso.'
                    : 'Entrada registrada com sucesso.',
                'success'
            )

            cancelarEstadia()
            carregarEstadias()

        } else {

            const erro = await response.json()

            showMsg(
                'msg-estadia',
                erro.erro,
                'error'
            )
        }

    } catch (error) {

        showMsg(
            'msg-estadia',
            'Erro ao salvar estadia.',
            'error'
        )
    }
}

/* EXCLUIR */

async function deletarEstadia(id) {

    const confirmar = confirm(
        'Deseja realmente excluir esta estadia?'
    )

    if (!confirmar) return

    try {

        const response = await fetch(
            `${API}/estadia/estadias/${id}`,
            {
                method: 'DELETE'
            }
        )

        if (response.ok) {

            showMsg(
                'msg-estadia',
                'Estadia excluída.',
                'success'
            )

            carregarEstadias()

        } else {

            showMsg(
                'msg-estadia',
                'Erro ao excluir estadia.',
                'error'
            )
        }

    } catch (error) {

        showMsg(
            'msg-estadia',
            'Erro ao excluir estadia.',
            'error'
        )
    }
}

/* INICIAR */

carregarVeiculos();