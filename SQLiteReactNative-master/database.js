import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('rpg.db');

export async function initDB() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS personagens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      classe TEXT NOT NULL,
      caracteristica TEXT NOT NULL,
      arma TEXT NOT NULL
    );
  `);
}

export async function adicionarPersonagem(nome, classe, caracteristica, arma) {
  await db.runAsync(
    'INSERT INTO personagens (nome, classe, caracteristica, arma) VALUES (?, ?, ?, ?);',
    [nome, classe, caracteristica, arma]
  );
}

export async function listarPersonagens() {
  const lista = await db.getAllAsync('SELECT * FROM personagens;');
  return lista;
}

export async function deletarPersonagem(id) {
  await db.runAsync('DELETE FROM personagens WHERE id = ?;', [id]);
}