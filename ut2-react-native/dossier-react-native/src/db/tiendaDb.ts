import * as SQLite from 'expo-sqlite';

export type Categoria = {
  id: number;
  nombre: string;
};

export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  descontinuado: number;
  categoria_id: number | null;
  categoria_nombre?: string | null;
};

export type FiltrosProducto = {
  nombre: string;
  precioMin: string;
  precioMax: string;
  ordenAsc: boolean;
};

export type CategoriaConProductos = {
  id: number;
  nombre: string;
  productos: {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
  }[];
};

let dbInstancia: SQLite.SQLiteDatabase | null = null;

export async function obtenerDbTienda(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstancia) {
    dbInstancia = await SQLite.openDatabaseAsync('dossier.db');
  }

  await dbInstancia.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      precio REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      descontinuado INTEGER NOT NULL DEFAULT 0,
      categoria_id INTEGER REFERENCES categorias(id)
    );
  `);

  const columnas = await dbInstancia.getAllAsync<{ name: string }>(
    'PRAGMA table_info(productos)'
  );
  const tieneCategoriaId = columnas.some(c => c.name === 'categoria_id');

  if (!tieneCategoriaId) {
    await dbInstancia.execAsync(
      'ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id);'
    );
  }

  return dbInstancia;
}

export async function insertarCategoria(nombre: string): Promise<number> {
  const db = await obtenerDbTienda();
  const resultado = await db.runAsync(
    'INSERT INTO categorias (nombre) VALUES (?)',
    nombre.trim()
  );
  return resultado.lastInsertRowId;
}

export async function listarCategorias(): Promise<Categoria[]> {
  const db = await obtenerDbTienda();
  return await db.getAllAsync<Categoria>(
    'SELECT id, nombre FROM categorias ORDER BY nombre COLLATE NOCASE ASC'
  );
}

export async function insertarProducto(
  nombre: string,
  precio: number,
  stock: number,
  descontinuado: boolean,
  categoriaId: number | null = null
): Promise<number> {
  const db = await obtenerDbTienda();
  const resultado = await db.runAsync(
    'INSERT INTO productos (nombre, precio, stock, descontinuado, categoria_id) VALUES (?, ?, ?, ?, ?)',
    nombre.trim(),
    precio,
    stock,
    descontinuado ? 1 : 0,
    categoriaId
  );
  return resultado.lastInsertRowId;
}

export async function buscarProductos(filtros: FiltrosProducto): Promise<Producto[]> {
  const db = await obtenerDbTienda();
  const condiciones: string[] = [];
  const parametros: (string | number)[] = [];

  const nombreLimpio = filtros.nombre.trim();
  if (nombreLimpio.length > 0) {
    condiciones.push('p.nombre LIKE ?');
    parametros.push(`%${nombreLimpio}%`);
  }

  const min = parseFloat(filtros.precioMin.replace(',', '.'));
  if (!isNaN(min)) {
    condiciones.push('p.precio >= ?');
    parametros.push(min);
  }

  const max = parseFloat(filtros.precioMax.replace(',', '.'));
  if (!isNaN(max)) {
    condiciones.push('p.precio <= ?');
    parametros.push(max);
  }

  const clausulaWhere =
    condiciones.length > 0 ? `WHERE ${condiciones.join(' AND ')}` : '';
  const clausulaOrder = filtros.ordenAsc
    ? 'ORDER BY p.nombre COLLATE NOCASE ASC'
    : 'ORDER BY p.id DESC';

  const sql = `
    SELECT p.id, p.nombre, p.precio, p.stock, p.descontinuado, p.categoria_id, c.nombre AS categoria_nombre
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    ${clausulaWhere}
    ${clausulaOrder}
  `;

  return await db.getAllAsync<Producto>(sql, ...parametros);
}

export async function listarCategoriasConProductos(): Promise<CategoriaConProductos[]> {
  const db = await obtenerDbTienda();

  const categorias = await db.getAllAsync<Categoria>(
    'SELECT id, nombre FROM categorias ORDER BY nombre COLLATE NOCASE ASC'
  );

  const filasRelacionadas = await db.getAllAsync<{
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria_id: number;
  }>(`
    SELECT p.id, p.nombre, p.precio, p.stock, p.categoria_id
    FROM productos AS p
    JOIN categorias AS c ON c.id = p.categoria_id
    ORDER BY c.nombre COLLATE NOCASE ASC, p.nombre COLLATE NOCASE ASC
  `);

  return categorias.map(cat => ({
    id: cat.id,
    nombre: cat.nombre,
    productos: filasRelacionadas
      .filter(p => p.categoria_id === cat.id)
      .map(({ id, nombre, precio, stock }) => ({ id, nombre, precio, stock })),
  }));
}
