import * as SQLite from 'expo-sqlite';

export type Persona = {
  id: number;
  nombre: string;
};

let dbInstancia: SQLite.SQLiteDatabase | null = null;

export async function obtenerDbPersonas(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstancia) {
    dbInstancia = await SQLite.openDatabaseAsync('dossier.db');
  }
  await dbInstancia.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS personas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    );
  `);
  return dbInstancia;
}

export async function insertarPersona(nombre: string): Promise<number> {
  const db = await obtenerDbPersonas();
  const resultado = await db.runAsync(
    'INSERT INTO personas (nombre) VALUES (?)',
    nombre.trim()
  );
  return resultado.lastInsertRowId;
}

export async function listarPersonas(): Promise<Persona[]> {
  const db = await obtenerDbPersonas();
  return await db.getAllAsync<Persona>(
    'SELECT id, nombre FROM personas ORDER BY id DESC'
  );
}
