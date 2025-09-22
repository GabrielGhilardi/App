const mysql = require("mysql2/promise");

//efetua a conexão
const pool = mysql.createPool({
  host: "localhost",     // endereço do servidor MySQL
  user: "root",          // usuário do banco
  password: "!Eukanuba1359", // senha do banco
  database: "db_financeiro",  // nome do banco de dados
  waitForConnections: true,
  connectionLimit: 10,   // quantas conexões simultâneas
  queueLimit: 0
});

// Testa a conexão ao iniciar
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Conectado ao MySQL com sucesso!");
    connection.release(); // devolve a conexão para o pool
  } catch (err) {
    console.error("❌ Erro ao conectar ao MySQL:", err.message);
  }
})();

module.exports = pool;