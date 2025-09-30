const {produtoModel } = require("../models/produtoModel");

const produtoController = {

    listarProdutos: async (req, res) => {
        try {
            const produtos = await produtoModel.buscarTodos();

            res.status(200).json(produtos);
        } catch (error) {
            console.log(`Erro ao listar produtos:`, error);
            res.status(500).json({ message: `Erro ao buscar produtos` });
        }
    }
}

module.exports = {produtoController};