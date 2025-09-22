//conxão banco de dados
const db = require("../config/database");

//cria um novo gasto
exports.criarGatos = async (nome, valor, gasto, dataGasto, dataVencimento, descricao) => {
    const [result] = await db.query(
        'INSERT INTO gastos (nome, valor, gasto, data_gasto, data_vencimento, descricao) VALUES (?, ?, ?, ?, ?, ?)',
        [nome, valor, gasto, dataGasto, dataVencimento, descricao]
    );
    return { id: result.insertId, nome, valor, gasto, dataGasto, dataVencimento, descricao };
};

//lista todos os gastos
exports.listarGastos = async () => {
    const [rows] = await db.query('SELECT * FROM gastos');
    return rows;
};  