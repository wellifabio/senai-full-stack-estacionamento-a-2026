const prisma = require("../data/prisma");

const VALOR_HORA = 20;

const cadastrar = async (req, res) => {
    const { placa } = req.body;

    try {
        const automovel = await prisma.automovel.findUnique({
            where: { placa }
        });

        if (!automovel) {
            return res.status(404).json({ erro: "Veículo não encontrado" });
        }

        const item = await prisma.estadia.create({
            data: { placa }
        });

        return res.status(201).json(item);
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const lista = await prisma.estadia.findMany();
        return res.status(200).json(lista);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao listar" });
    }
};

const buscar = async (req, res) => {
    const { id } = req.params;

    try {
        const item = await prisma.estadia.findUnique({
            where: { id: Number(id) }
        });

        if (!item) {
            return res.status(404).json({ erro: "Estadia não encontrada" });
        }

        return res.status(200).json(item);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao buscar" });
    }
};

const atualizar = async (req, res) => {
    const { id } = req.params;
    const { saida } = req.body;

    try {
        const estadia = await prisma.estadia.findUnique({
            where: { id: Number(id) }
        });

        if (!estadia) {
            return res.status(404).json({ erro: "Estadia não encontrada" });
        }

        let valorTotal = estadia.valorTotal;

        if (saida) {
            const entrada = new Date(estadia.entrada);
            const saidaDate = new Date(saida);

            const diffMs = saidaDate - entrada;
            const horas = diffMs / (1000 * 60 * 60);

            valorTotal = horas * VALOR_HORA;
        }

        const item = await prisma.estadia.update({
            where: { id: Number(id) },
            data: {
                saida,
                valorTotal
            }
        });

        return res.status(200).json(item);

    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
};

const excluir = async (req, res) => {
    const { id } = req.params;

    try {
        const item = await prisma.estadia.delete({
            where: { id: Number(id) }
        });

        return res.status(200).json(item);
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
};