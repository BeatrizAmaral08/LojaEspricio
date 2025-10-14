const { sql, getConnection } = require("../config/db");

const clienteModel = {
    //busca todos os clientes
    buscarTodos: async () => {

        try {

            const pool = await getConnection();

            let sql = 'SELECT * FROM clientes';

            const result = await pool.request().query(sql);

            return result.recordset;


        } catch (error) {
            console.error(`Erro ao buscar clientes:`, error);
            throw error;
        }
    },

    //cria clientes especificando por nome e CPF
    inserirCliente: async (nomeCliente, cpfCliente) => {
        try {

            const pool = await getConnection();

            let querysql = `INSERT INTO Clientes(nomeCliente, cpfCliente) VALUES(@nomeCliente, @cpfCliente)`;

            //insere o cliente pelo nome e CPF, usando o VARCHAR para ter uma quantidade definida de caracteres e CHAR para conter apenas números
            await pool.request()
                .input('nomeCliente', sql.VarChar(40), nomeCliente)
                .input('cpfCliente', sql.CHAR(14), cpfCliente)
                .query(querysql);

        } catch (error) {
            console.error(`Erro ao inserir cliente`, error);
            throw error;
        }
    }
}

module.exports = { clienteModel }