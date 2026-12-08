import * as SQLite from 'expo-sqlite';

export type Propietario = {
  id: number;
  nombre: string;
};

export type Casa = {
  referencia_catastral: string;
  direccion: string;
};

export type PropietarioConCasas = {
  id: number;
  nombre: string;
  casas: Casa[];
};

export type AsociacionDetalle = {
  propietario_id: number;
  propietario_nombre: string;
  casa_ref: string;
  casa_direccion: string;
};

let dbInstancia: SQLite.SQLiteDatabase | null = null;

export async function obtenerDbCatastro(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstancia) {
    dbInstancia = await SQLite.openDatabaseAsync('dossier.db');
  }

  await dbInstancia.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS propietarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS casas (
      referencia_catastral TEXT PRIMARY KEY,
      direccion TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS propietarios_casas (
      propietario_id INTEGER NOT NULL,
      casa_ref TEXT NOT NULL,
      PRIMARY KEY (propietario_id, casa_ref),
      FOREIGN KEY (propietario_id) REFERENCES propietarios(id),
      FOREIGN KEY (casa_ref) REFERENCES casas(referencia_catastral)
    );
  `);

  return dbInstancia;
}

export async function insertarPropietario(nombre: string): Promise<number> {
  const db = await obtenerDbCatastro();
  const resultado = await db.runAsync(
    'INSERT INTO propietarios (nombre) VALUES (?)',
    nombre.trim()
  );
  return resultado.lastInsertRowId;
}

export async function listarPropietarios(): Promise<Propietario[]> {
  const db = await obtenerDbCatastro();
  return await db.getAllAsync<Propietario>(
    'SELECT id, nombre FROM propietarios ORDER BY nombre COLLATE NOCASE ASC'
  );
}

export async function insertarCasa(
  referenciaCatastral: string,
  direccion: string
): Promise<void> {
  const db = await obtenerDbCatastro();
  await db.runAsync(
    'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
    referenciaCatastral.trim().toUpperCase(),
    direccion.trim()
  );
}

export async function listarCasas(): Promise<Casa[]> {
  const db = await obtenerDbCatastro();
  return await db.getAllAsync<Casa>(
    'SELECT referencia_catastral, direccion FROM casas ORDER BY direccion COLLATE NOCASE ASC'
  );
}

export async function asociarPropietarioCasa(
  propietarioId: number,
  casaRef: string
): Promise<void> {
  const db = await obtenerDbCatastro();

  const propExiste = await db.getFirstAsync<{ id: number }>(
    'SELECT id FROM propietarios WHERE id = ?',
    propietarioId
  );
  if (!propExiste) {
    throw new Error('La persona propietaria seleccionada no existe.');
  }

  const casaExiste = await db.getFirstAsync<{ referencia_catastral: string }>(
    'SELECT referencia_catastral FROM casas WHERE referencia_catastral = ?',
    casaRef
  );
  if (!casaExiste) {
    throw new Error('La referencia catastral seleccionada no existe.');
  }

  await db.runAsync(
    'INSERT INTO propietarios_casas (propietario_id, casa_ref) VALUES (?, ?)',
    propietarioId,
    casaRef
  );
}

export async function obtenerCasasDePropietario(id: number): Promise<Casa[]> {
  const db = await obtenerDbCatastro();
  return await db.getAllAsync<Casa>(
    `SELECT c.*
     FROM casas AS c
     JOIN propietarios_casas AS pc
       ON pc.casa_ref = c.referencia_catastral
     WHERE pc.propietario_id = ?
     ORDER BY c.direccion COLLATE NOCASE ASC`,
    id
  );
}

export async function listarPropietariosConCasas(): Promise<PropietarioConCasas[]> {
  const propietarios = await listarPropietarios();
  const resultado: PropietarioConCasas[] = [];

  for (const prop of propietarios) {
    const casas = await obtenerCasasDePropietario(prop.id);
    resultado.push({
      id: prop.id,
      nombre: prop.nombre,
      casas,
    });
  }

  return resultado;
}

export async function listarAsociaciones(): Promise<AsociacionDetalle[]> {
  const db = await obtenerDbCatastro();
  return await db.getAllAsync<AsociacionDetalle>(`
    SELECT pc.propietario_id, p.nombre AS propietario_nombre, pc.casa_ref, c.direccion AS casa_direccion
    FROM propietarios_casas AS pc
    JOIN propietarios AS p ON p.id = pc.propietario_id
    JOIN casas AS c ON c.referencia_catastral = pc.casa_ref
    ORDER BY pc.propietario_id ASC, pc.casa_ref ASC
  `);
}

export async function eliminarAsociacionPropietarioCasa(
  propietarioId: number,
  referencia: string
): Promise<number> {
  const db = await obtenerDbCatastro();
  const resultado = await db.runAsync(
    'DELETE FROM propietarios_casas WHERE propietario_id = ? AND casa_ref = ?',
    propietarioId,
    referencia.trim().toUpperCase()
  );
  return resultado.changes;
}

export async function saveAtOnce(casas: Casa[]): Promise<void> {
  const db = await obtenerDbCatastro();

  await db.withExclusiveTransactionAsync(async tx => {
    for (const casa of casas) {
      await tx.runAsync(
        'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
        casa.referencia_catastral.trim().toUpperCase(),
        casa.direccion.trim()
      );
    }
  });
}

