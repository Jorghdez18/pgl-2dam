import * as SQLite from 'expo-sqlite';

export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  descontinuado: number;
};

export type FiltrosProducto = {
  nombre: string;
  precioMin: string;
  precioMax: string;
  ordenAsc: boolean;
};

let dbInstancia: SQLite.SQLiteDatabase | null = null;

export async function obtenerDbTienda(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstancia) {
    dbInstancia = await SQLite.openDatabaseAsync('dossier.db');
  }
  await dbInstancia.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      precio REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      descontinuado INTEGER NOT NULL DEFAULT 0
    );
  `);
  return dbInstancia;
}

export async function insertarProducto(
  nombre: string,
  precio: number,
  stock: number,
  descontinuado: boolean
): Promise<number> {
  const db = await obtenerDbTienda();
  const resultado = await db.runAsync(
    'INSERT INTO productos (nombre, precio, stock, descontinuado) VALUES (?, ?, ?, ?)',
    nombre.trim(),
    precio,
    stock,
    descontinuado ? 1 : 0
  );
  return resultado.lastInsertRowId;
}

export async function buscarProductos(filtros: FiltrosProducto): Promise<Producto[]> {
  const db = await obtenerDbTienda();
  const condiciones: string[] = [];
  const parametros: (string | number)[] = [];

  const nombreLimpio = filtros.nombre.trim();
  if (nombreLimpio.length > 0) {
    condiciones.push('nombre LIKE ?');
    parametros.push(`%${nombreLimpio}%`);
  }

  const min = parseFloat(filtros.precioMin.replace(',', '.'));
  if (!isNaN(min)) {
    condiciones.push('precio >= ?');
    parametros.push(min);
  }

  const max = parseFloat(filtros.precioMax.replace(',', '.'));
  if (!isNaN(max)) {
    condiciones.push('precio <= ?');
    parametros.push(max);
  }

  const clausulaWhere =
    condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';
  const clausulaOrder = filtros.ordenAsc
    ? 'ORDER BY nombre COLLATE NOCASE ASC'
    : 'ORDER BY id DESC';

  const sql = `SELECT id, nombre, precio, stock, descontinuado FROM productos ${clausulaWhere} ${clausulaOrder}`;

  return await db.getAllAsync<Producto>(sql, ...parametros);
}
