const prisma = require("../data/prisma");

const cadastrar = async (req, res) => {
    const data = req.body;

    try {
        const item = await prisma.automovel.create({ data });
        return res.status(201).json(item);
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const lista = await prisma.automovel.findMany();
        return res.status(200).json(lista);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao listar" });
    }
};

const buscar = async (req, res) => {
    const { placa } = req.params;

    try {
        const item = await prisma.automovel.findUnique({
            where: { placa },
            include: { Estadias: true }
        });

        if (!item) {
            return res.status(404).json({ erro: "Veículo não encontrado" });
        }

        return res.status(200).json(item);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao buscar" });
    }
};

const atualizar = async (req, res) => {
    const { placa } = req.params;
    const dados = req.body;

    try {
        const item = await prisma.automovel.update({
            where: { placa },
            data: dados
        });

        return res.status(200).json(item);
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
};

const excluir = async (req, res) => {
    const { placa } = req.params;

    try {
        const item = await prisma.automovel.delete({
            where: { placa }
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