# Guía de Defensa — Dossier React Native (Prácticas 15 - 40)

Este documento resume los patrones de arquitectura, funciones clave y decisiones técnicas implementadas en el proyecto para la defensa oral.

---

## 1. Arquitectura General del Proyecto

* **`src/app/`:** Rutas de Expo Router. Los archivos **`_layout.tsx`** definen los navegadores (`Stack`, `Drawer`, `Tabs`); nunca son pantallas visibles por sí mismas.
* **`src/screens/`:** Pantallas completas independientes (Prácticas 15 a 33).
* **`src/components/`:** Tarjetas visuales reutilizables (`MascotaCard`, `MascotaDetalle`, `PokemonCard`).
* **`src/context/`:** Estado global compartido (`TareasContext.tsx`).
* **`src/api/`:** Capa de peticiones HTTP (`pokemon.ts`).
* **`src/db/`:** Capa de persistencia local en SQLite (`personasDb.ts`, `tiendaDb.ts`, `catastroDb.ts`).

---

##  2. Patrones Generales de React y TypeScript

### Actualizador genérico de formularios (`cambiarCampo`)
```ts
function cambiarCampo<K extends keyof DatosPersona>(campo: K, valor: DatosPersona[K]) {
  setDatos(actual => ({ ...actual, [campo]: valor }));
}
```
* **¿Qué hace?** Modifica un único campo dentro de un estado que es un objeto sin borrar el resto de campos.
* **Genérico `<K extends keyof DatosPersona>`:** Garantiza en tiempo de compilación que `campo` sea una clave válida del tipo y que `valor` coincida con su tipo exacto.
* **Operador spread (`...actual`):** Clona el objeto anterior y sobrescribe dinámicamente (`[campo]`) solo la propiedad modificada.

###  Inmutabilidad en listas (`useState` con arrays)
* **Modificar un elemento (`.map`):** `lista.map(item => item.id === id ? { ...item, ... } : item)`. Devuelve un array nuevo clonando únicamente el elemento cuyo ID coincide.
* **Eliminar un elemento (`.filter`):** `lista.filter(item => item.id !== id)`. Crea un array nuevo excluyendo el elemento indicado.
* **Añadir un elemento:** `[nuevoItem, ...lista]` inserta el registro al inicio creando un array nuevo sin mutar el estado con `.push()`.

###  Hooks de ciclo de vida y rendimiento
* **`useEffect(..., [])`:** Se ejecuta **una sola vez** al montar la pantalla (carga inicial de API o apertura de SQLite). Si devuelve `return () => ...`, ejecuta la limpieza (*cleanup*) al desmontar el componente.
* **`useFocusEffect(useCallback(...))`:** Se ejecuta **cada vez que la pestaña o pantalla vuelve a recibir el foco**, refrescando las consultas de SQLite tras crear o borrar registros en otra vista.
* **`useMemo` / `useCallback`:** Memorizan cálculos o referencias de funciones entre renderizados para evitar bucles infinitos en los efectos.

###  Componentes visuales recurrentes
* **`FlatList`:** Renderiza listas extensas de forma eficiente. Requiere `data`, `renderItem` y **`keyExtractor={item => String(item.id)}`** para identificar cada fila de forma única.
* **`SafeAreaView`:** Protege la interfaz frente a los bordes físicos de la pantalla (*notch*, barra de estado y gestos inferiores).

---

##  3. Navegación y Estado Global (P20 - P27)

* **`router.push` vs `router.replace`:** `push` apila pantallas permitiendo volver atrás; `replace` sustituye la ruta actual (utilizado para regresar al índice general sin acumular historial).
* **Rutas dinámicas (`[id].tsx` — P26, P28):** Los parámetros se envían mediante `params: { id }` y se recuperan en destino con **`useLocalSearchParams()`**.
* **Navegadores anidados (`Drawer` + `Stack` / `Tabs` + `Stack` — P24, P27):** Se organizan en subcarpetas con su propio `_layout.tsx` ocultando la cabecera del navegador padre (**`headerShown: false`**) para evitar cabeceras duplicadas.
* **Menú lateral personalizado (`drawerContent` — P25):** Reemplaza el menú predeterminado por `MenuLateralPersonalizado`, navegando mediante `props.navigation.navigate(...)` y resaltando la ruta activa con `props.state.index`.
* **Context API (`useTareas` en `TareasContext.tsx` — P23, P24):** Comparte `tareas` y `setTareas` entre la lista y el formulario sin *prop drilling*. Lanza un `Error` controlado si se invoca fuera de `<TareasProvider>`.

---

##  4. APIs, RSS, Permisos y Almacenamiento (P28 - P31)

* **PokeAPI (`obtenerListaPokemon` en `src/api/pokemon.ts` — P28):** Usa `fetch` con `async/await` y verifica **`if (!respuesta.ok)`**. Controla tres estados visuales: **carga** (`ActivityIndicator`), **error de red** y **lista vacía** (`ListEmptyComponent`). Extrae el ID de la URL con `.split('/').filter(Boolean)` para construir la ruta de la imagen oficial.
* **WebView y Noticias RSS (`cargarRSS` en `Practica31Screen.tsx` — P31):** `WebView` renderiza URLs y HTML. Como el feed RSS es **XML**, se transforma a objetos JavaScript mediante **`fast-xml-parser`** (`XMLParser` con `processEntities: false`) antes de pasarlo a `FlatList`.
* **Permisos de Ubicación (`Practica29Screen.tsx` — P29):** Se solicitan en tiempo de ejecución con **`requestForegroundPermissionsAsync()`**. Si `status !== 'granted'`, bloquea la lectura de `getCurrentPositionAsync()` y muestra un aviso comprensible al usuario.
* **Persistencia Clave/Valor (`obtenerYGuardarUbicacion` en `Practica30Screen.tsx` — P30):** `AsyncStorage` solo almacena texto (`string`); lee el historial previo con `getItem`, lo reconstruye con **`JSON.parse()`**, añade la nueva posición al inicio y guarda todo serializado con **`JSON.stringify()`** (`setItem`).

---

##  5. Bases de Datos SQLite (P32 - P40)

###  Métodos principales de `expo-sqlite`
* **`execAsync`:** Sentencias SQL estáticas de definición (`CREATE TABLE IF NOT EXISTS`) y activación de claves externas (**`PRAGMA foreign_keys = ON`**).
* **`runAsync`:** Operaciones de escritura (`INSERT`, `UPDATE`, `DELETE`) usando marcadores **`?`** para prevenir inyección SQL. Devuelve `lastInsertRowId` o `changes`.
* **`getAllAsync<T>` / `getFirstAsync<T>`:** Consultas `SELECT` tipadas (devuelven array o un único registro / `null`).

###  Tienda y Relación `1:N` (`src/db/tiendaDb.ts` — P34 a P37)
* **Migración segura (`obtenerDbTienda`):** Inspecciona las columnas existentes con `PRAGMA table_info(productos)` y ejecuta **`ALTER TABLE`** para añadir `categoria_id` sin eliminar los productos creados previamente.
* **Búsqueda filtrada (`buscarProductos`):** Acumula condiciones (`LIKE ?`, `>= ?`, `<= ?`) y valores en arrays independientes para unirlos con `AND` y pasar `...parametros` de forma segura, controlando el `ORDER BY` mediante un `Switch`.
* **Agrupación `1:N` (`listarCategoriasConProductos`):** Ejecuta un **`JOIN`** entre `productos` y `categorias` y agrupa los artículos bajo cada categoría combinando `.map()` y `.filter()`.

###  Catastro y Relación `N:M` (`src/db/catastroDb.ts` — P38 a P40)
* **Tabla intermedia (`propietarios_casas`):** Define una clave primaria compuesta **`PRIMARY KEY (propietario_id, casa_ref)`** que impide duplicar relaciones, junto con `FOREIGN KEY` hacia ambas entidades.
* **Carga paralela (`asociar.tsx`):** Ejecuta **`Promise.all([listarPropietarios(), listarCasas()])`** para cargar ambos selectores simultáneamente.
* **Eliminación selectiva (`eliminarAsociacionPropietarioCasa` — P39):** Ejecuta `DELETE` únicamente sobre `propietarios_casas` sin borrar propietarios ni viviendas, verificando `resultado.changes`.
* **Transacción atómica (`saveAtOnce` — P40):** Utiliza **`withExclusiveTransactionAsync(async tx => ...)`** para insertar un lote de casas en bloque; si se produce un error (como una clave primaria duplicada), revierte toda la operación (**`rollback`**) sin dejar datos guardados a medias.

##  6. Conceptos Transversales Frecuentes

* **Validación y conversión (`trim`, `parseFloat`, `isNaN`):** `.trim()` limpia espacios vacíos; `.replace(',', '.')` normaliza comas decimales antes de usar `parseFloat`; `isNaN()` detecta entradas numéricas inválidas antes de insertar en SQLite.
* **Renderizado condicional (`&&` y `? :`):** `{error && <View>...}` muestra alertas solo cuando existen; `{cargando ? <ActivityIndicator /> : <FlatList />}` alterna entre estado de carga y datos.
* **`ScrollView` vs `FlatList`:** `ScrollView` carga todo de golpe (ideal para formularios); `FlatList` virtualiza filas visibles para optimizar memoria en listas largas.
* **`try / catch / finally`:** `try` ejecuta operaciones asíncronas (`fetch`, GPS, SQLite); `catch` evita cierres inesperados capturando errores de red o claves duplicadas; `finally` apaga siempre `setCargando(false)`.

