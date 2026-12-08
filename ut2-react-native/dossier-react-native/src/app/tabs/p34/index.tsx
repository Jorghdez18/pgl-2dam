import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    Categoria,
    insertarProducto,
    listarCategorias,
} from '../../../db/tiendaDb';

export default function AltaProductoScreen() {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [descontinuado, setDescontinuado] = useState(false);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<number | null>(null);
  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      listarCategorias()
        .then(lista => setCategorias(lista))
        .catch(() => setMensajeError('No se pudieron cargar las categorías.'));
    }, [])
  );

  const guardar = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const nombreLimpio = nombre.trim();
    const precioNum = parseFloat(precio.replace(',', '.'));
    const stockNum = parseInt(stock, 10);

    if (!nombreLimpio) {
      setMensajeError('El nombre del alimento es obligatorio.');
      return;
    }
    if (isNaN(precioNum) || precioNum < 0) {
      setMensajeError('Introduce un precio válido.');
      return;
    }
    if (isNaN(stockNum) || stockNum < 0) {
      setMensajeError('Introduce una cantidad de stock válida.');
      return;
    }

    try {
      const id = await insertarProducto(
        nombreLimpio,
        precioNum,
        stockNum,
        descontinuado,
        categoriaSeleccionada
      );
      setMensajeOk(`Producto "${nombreLimpio}" guardado con ID #${id}.`);
      setNombre('');
      setPrecio('');
      setStock('');
      setDescontinuado(false);
      setCategoriaSeleccionada(null);
    } catch {
      setMensajeError('Error al guardar el producto en SQLite.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Registrar Alimento</Text>

        <Text style={styles.etiqueta}>Nombre del producto</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. Aceite de oliva, Leche entera..."
          value={nombre}
          onChangeText={setNombre}
        />

        <View style={styles.filaDoble}>
          <View style={styles.columna}>
            <Text style={styles.etiqueta}>Precio (€)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej. 2.50"
              keyboardType="decimal-pad"
              value={precio}
              onChangeText={setPrecio}
            />
          </View>

          <View style={styles.columna}>
            <Text style={styles.etiqueta}>Stock (uds.)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej. 20"
              keyboardType="number-pad"
              value={stock}
              onChangeText={setStock}
            />
          </View>
        </View>

        <Text style={styles.etiqueta}>Categoría asignada</Text>
        <View style={styles.contenedorChips}>
          <TouchableOpacity
            style={[
              styles.chip,
              categoriaSeleccionada === null && styles.chipActivo,
            ]}
            onPress={() => setCategoriaSeleccionada(null)}
          >
            <Text
              style={[
                styles.textoChip,
                categoriaSeleccionada === null && styles.textoChipActivo,
              ]}
            >
              Sin categoría
            </Text>
          </TouchableOpacity>

          {categorias.map(cat => {
            const activa = categoriaSeleccionada === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.chip, activa && styles.chipActivo]}
                onPress={() => setCategoriaSeleccionada(cat.id)}
              >
                <Text
                  style={[
                    styles.textoChip,
                    activa && styles.textoChipActivo,
                  ]}
                >
                  {cat.nombre}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.filaSwitch}>
          <Text style={styles.etiqueta}>¿Producto descontinuado?</Text>
          <Switch
            value={descontinuado}
            onValueChange={setDescontinuado}
            thumbColor={descontinuado ? '#c62828' : '#2e7d32'}
          />
        </View>

        <TouchableOpacity style={styles.botonGuardar} onPress={guardar}>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Guardar Producto</Text>
        </TouchableOpacity>

        {mensajeOk && (
          <View style={styles.cajaOk}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#2e7d32" />
            <Text style={styles.textoOk}>{mensajeOk}</Text>
          </View>
        )}

        {mensajeError && (
          <View style={styles.cajaError}>
            <Ionicons name="alert-circle-outline" size={20} color="#c62828" />
            <Text style={styles.textoError}>{mensajeError}</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.botonIndice}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.textoBotonIndice}>Volver al índice general</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#f1f8e9',
    padding: 18,
    justifyContent: 'center',
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    gap: 12,
    elevation: 2,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1b5e20',
    textAlign: 'center',
    marginBottom: 4,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#c5e1a5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  filaDoble: {
    flexDirection: 'row',
    gap: 12,
  },
  columna: {
    flex: 1,
    gap: 6,
  },
  contenedorChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#81c784',
    backgroundColor: '#f1f8e9',
  },
  chipActivo: {
    backgroundColor: '#2e7d32',
    borderColor: '#2e7d32',
  },
  textoChip: {
    fontSize: 13,
    color: '#1b5e20',
    fontWeight: '600',
  },
  textoChipActivo: {
    color: '#ffffff',
  },
  filaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  botonGuardar: {
    backgroundColor: '#2e7d32',
    paddingVertical: 13,
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  cajaOk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 10,
  },
  textoOk: {
    flex: 1,
    color: '#1b5e20',
    fontSize: 13,
    fontWeight: '600',
  },
  cajaError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffebee',
    padding: 10,
    borderRadius: 10,
  },
  textoError: {
    flex: 1,
    color: '#c62828',
    fontSize: 13,
    fontWeight: '500',
  },
  botonIndice: {
    alignItems: 'center',
    paddingVertical: 8,
    marginTop: 4,
  },
  textoBotonIndice: {
    color: '#616161',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
