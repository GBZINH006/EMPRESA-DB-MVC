const fs = require('fs/promises');

async function adicionarUsuario() {
    try {
        const data = await fs.readFile('db.json', 'utf8');
        const db = JSON.parse(data);

        const novoUsuario = { "id": 3, "nome": "Ana" };
        db.usuarios.push(novoUsuario);

        await fs.writeFile('db.json', JSON.stringify(db, null, 2));

        console.log('Usuário adicionado com sucesso. Lista atualizada:')
        console.log(db.usuarios);

    } catch (error) {
        console.error('Ocorreu um erro ao manipular o arquivo db.json:', error.message);
    }
}

adicionarUsuario();