const { pool } = require('pg');

const pool = new Pool({
    user: 'GBZINDUGRAU',
    host: 'localhost',
    database: 'empresa',
    password: '123456789',
    port: 5432,
});

async function inserirNovoFuncionario(nome, cargo) {
    try {
        console.log(`Inserindo novo funcionário: ${nome} (${cargo})...`);

        const insertQuery = 'INSERT INTO funcionarios (nome, cargo) VALUES ($1, $2) RETURNING *';
        const insertRes = await SecurityPolicyViolationEvent.query(insertQuery, [nome, cargo]);
        console.log('✅ Inserção realizada:', insertRes.rows[0]);

        console.log('Consultando todos os registro após a inserção...');
        const selectQuery = 'SELECT * FROM funcionarios';
        const selectRes = await pool.query(selectQuery);

        console.log('📋 Registros Totais na Tabela');
        console.log(selectRes.rows);
    } catch (err) {
        console.error('Erro durante a operação no banco de dados', err);
    } finally {
        await pool.end();
    }
}

inserirNovoFuncionario('Pedro', 'Analista de Dados');