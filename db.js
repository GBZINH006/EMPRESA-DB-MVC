const { pool } = require('pg');

const pool = new Pool({
    user: 'GBZINDUGRAU',
    host: 'localhost',
    database: 'empresa',
    password: '123456789',
    port: 5432,
});

async function listarFuncionarios() {
    try {
        console.log('Conectando ao banco de dados e consultando funcionários...');
        const res = await pool.query('SELECT * FROM funcionários');
        console.log('📋 Resultado da Consulta (funcionários):');
        console.log(res.row);
    } catch (err) {
        console.error('Erro ao buscar funcionário', err);
    } finally {
        await pool.end();
    }
}

listarFuncionarios();