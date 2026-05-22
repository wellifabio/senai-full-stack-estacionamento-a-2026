const prisma = require("../data/prisma");

const cadastrar = async (req, res) => {
    const data = req.body;

    const estadiaAberta = await prisma.estadia.findFirst({
        where: {
            automovelPlaca: data.automovelPlaca,
            saida: null
        }
    });

    if (estadiaAberta) {
        return res.status(400).json({
            erro: "Veículo já possui estadia ativa."
        });
    }

    const item = await prisma.estadia.create({
        data: {
            automovelPlaca: data.automovelPlaca,
            valorHora: data.valorHora
        }
    });

    return res.status(201).json(item);
};

const listar = async (req, res) => {
    const lista = await prisma.estadia.findMany();

    return res.status(200).json(lista);
};

const buscar = async (req, res) => {
    const { id } = req.params;

    const item = await prisma.estadia.findUnique({
        where: { id: Number(id) }
    });

    return res.status(200).json(item);
};

const atualizar = async (req, res) => {
    const { id } = req.params;

    const estadia = await prisma.estadia.findUnique({
        where: { id: Number(id) }
    });

    if (!estadia) {
        return res.status(404).json({ erro: "Estadia não encontrada" });
    }

    const saida = new Date();

    const entrada = new Date(estadia.entrada);

    const horas = (saida - entrada) / (1000 * 60 * 60);

    const valorTotal = horas * estadia.valorHora;

    const item = await prisma.estadia.update({
        where: { id: Number(id) },
        data: {
            saida,
            valorTotal
        }
    });

    return res.status(200).json(item);
};

const excluir = async (req, res) => {
    const { id } = req.params;
    
    const item = await prisma.estadia.delete({
        where: { id : Number(id) }
    });

    res.json(item).status(200).end();
};
const finalizarEstadia = async (req, res) => {
    try {
        const { automovelPlaca } = req.body;

        const estadia = await prisma.estadia.findFirst({
            where: {
                automovelPlaca,
                saida: null
            }
        });

        if (!estadia) {
            return res.status(404).json({ erro: "Estadia não encontrada" });
        }

        const saida = new Date();
        const entrada = new Date(estadia.entrada);

        const horas = (saida - entrada) / (1000 * 60 * 60);
        const total = horas * estadia.valorHora;

        const atualizado = await prisma.estadia.update({
            where: { id: estadia.id },
            data: {
                saida,
                valorTotal: total
            }
        });

        return res.status(200).json(atualizado);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: "Erro ao finalizar estadia" });
    }
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    finalizarEstadia
}
