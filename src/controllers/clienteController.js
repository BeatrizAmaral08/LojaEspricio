const { clienteModel } = require("../models/clienteModel");

const clienteController = {
    //busca todos os clientes 
    listarClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodos();

            res.status(200).json(clientes);
        } catch (error) {
            console.log(`Erro ao listar clientes:`, error);
            res.status(500).json({ message: `Erro ao buscar clientes` });
        }
    },
    //cria novos clientes, pedindo nome e CPF
    criarCliente: async (req, res) => {
        try {

            const { nomeCliente, cpfCliente } = req.body;
            if (nomeCliente == undefined || cpfCliente == undefined) {
                return res.status(400).json({ erro: `campos obrigatorios não foram preenchidos` });
            }

            // certifica que o cliente foi cadastrado com sucesso, ou se teve erros
            await clienteModel.inserirCliente(nomeCliente, cpfCliente);

            res.status(201).json({ message: 'Usuário cadastrado com sucesso!' });

        } catch (error) {

            console.error('Error ao cadastrar usuário:', error);

            res.status(500).json({ erro: 'Erro no servidor ao cadastar usuário!' });
        }
    }
}

module.exports = { clienteController };