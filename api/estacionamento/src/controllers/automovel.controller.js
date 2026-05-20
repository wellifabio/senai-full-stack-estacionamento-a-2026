const prisma = require("../data/prisma");

const cadastrar = async (req, res) => {
    const data = req.body;

    const item = await prisma.automovel.create({
        data
    });

    res.json(item).status(201).end();
};

const listar = async (req, res) => {
    const lista = await prisma.automovel.findMany();

    res.json(lista).status(200).end();
};

const buscar = async (req, res) => {
    const { id } = req.params;
    
    const item = await prisma.automovel.findUnique({
        where: { id : Number(id) }
    });

    res.json(item).status(200).end();
};

const atualizar = async (req, res) => {
    const { placa } = req.params;
    const dados = req.body;

    const item = await prisma.automovel.update({
        where: {
            placa: placa
        },
        data: dados
    });

    res.status(200).json(item);
};

const excluir = async (req, res) => {
    const { placa } = req.params;

    const item = await prisma.automovel.delete({
        where: {
            placa
        }
    });

    res.json(item);
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
}
