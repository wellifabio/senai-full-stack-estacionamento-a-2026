const prisma = require('../data/prisma');

const cadastrar = async (req, res) => {
    const data = req.body;

    if (data.saida) {
        data.saida = new Date(data.saida);
    }

    const item = await prisma.estadia.create({
        data
    });

    res.status(201).json(item);
};

const listar = async (req, res) => {
    const lista = await prisma.estadia.findMany();

    res.status(200).json(lista);
};

const buscar = async (req, res) => {
    const { id } = req.params;

    const item = await prisma.estadia.findUnique({
        where: {
            id: Number(id)
        }
    });

    res.status(200).json(item);
};

const atualizar = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    if (data.saida) {
        data.saida = new Date(data.saida);
    }

    const item = await prisma.estadia.update({
        where: {
            id: Number(id)
        },
        data
    });

    res.status(200).json(item);
};

const excluir = async (req, res) => {
    const { id } = req.params;

    const item = await prisma.estadia.delete({
        where: {
            id: Number(id)
        }
    });

    res.status(200).json(item);
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
};