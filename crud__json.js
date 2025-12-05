const fs = require('fs/promises');
const DB_FILE = 'db.json';

async function readDatabase() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { usuarios: [] };
  }
}

async function writeDatabase(db) {
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2));
}

async function criarUsuario(nome) {
  const db = await readDatabase();
  const novoId = db.usuarios.length > 0 ? Math.max(...db.usuarios.map(u => u.id)) + 1 : 1;
  const novoUsuario = { id: novoId, nome };
  db.usuarios.push(novoUsuario);
  await writeDatabase(db);
  console.log(`✅ Usuário '${nome}' criado com sucesso.`);
}

async function listarUsuarios() {
  const db = await readDatabase();
  console.log('📋 Lista de Usuários:', db.usuarios);
  return db.usuarios;
}

async function atualizarUsuario(id, novoNome) {
  const db = await readDatabase();
  const usuarioIndex = db.usuarios.findIndex(u => u.id === id);

  if (usuarioIndex !== -1) {
    db.usuarios[usuarioIndex].nome = novoNome;
    await writeDatabase(db);
    console.log(`🔄 Usuário ID ${id} atualizado para '${novoNome}'.`);
  } else {
    console.log(`❌ Usuário ID ${id} não encontrado.`);
  }
}

async function deletarUsuario(id) {
  const db = await readDatabase();
  const usuariosAntes = db.usuarios.length;
  db.usuarios = db.usuarios.filter(u => u.id !== id);

  if (db.usuarios.length < usuariosAntes) {
    await writeDatabase(db);
    console.log(`🗑️ Usuário ID ${id} deletado.`);
  } else {
    console.log(`❌ Usuário ID ${id} não encontrado para deleção.`);
  }
}

async function testarCrud() {
  console.log('--- Iniciando Testes CRUD ---');
  await criarUsuario('Alice');
  await criarUsuario('Bob');
  await listarUsuarios();
  await atualizarUsuario(1, 'Maria Silva');
  await listarUsuarios();
  await deletarUsuario(2);
  await listarUsuarios();
  console.log('--- Testes Concluídos ---');
}

testarCrud();
