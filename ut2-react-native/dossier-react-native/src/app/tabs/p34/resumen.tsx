import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import {
    CategoriaConProductos,
    listarCategoriasConProductos,
} from '../../../db/tiendaDb';

export default function CategoriasConProductosScreen() {
  const [datos, setDatos] = useState<CategoriaConProductos[]>([]);

  useFocusEffect(
    useCallback(() => {
      listarCategoriasConProductos()
        .then(resultado => setDatos(resultado))
        .catch(() => setDatos([]));
    }, [])
  );

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={datos}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.tarjetaCategoria}>
            <View style={styles.cabeceraCategoria}>
              <Ionicons name="folder-open-outline" size={22} color="#1b5e20" />
              <Text style={styles.nombreCategoria}>{item.nombre}</Text>
              <View style={styles.badgeContador}>
                <Text style={styles.textoContador}>{item.productos.length}</Text>
              </View>
            </View>

            {item.productos.length === 0 ? (
              <Text style={styles.sinProductos}>
                Sin productos asociados a esta categoría.
              </Text>
            ) : (
              <View style={styles.listaProductos}>
                {item.productos.map(prod => (
                  <View key={prod.id} style={styles.filaProducto}>
                    <Text style={styles.nombreProducto}>• {prod.nombre}</Text>
                    <Text style={styles.precioProducto}>
                      {prod.precio.toFixed(2)} € ({prod.stock} uds.)
                    </Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.cajaJson}>
              <Text style={styles.etiquetaJson}>JSON:</Text>
              <Text style={styles.textoJson}>
                {JSON.stringify(item.productos)}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay categorías registradas todavía.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f1f8e9',
  },
  lista: {
    padding: 14,
    gap: 12,
  },
  tarjetaCategoria: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#c5e1a5',
    gap: 10,
    elevation: 2,
  },
  cabeceraCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e8f5e9',
    paddingBottom: 8,
  },
  nombreCategoria: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1b5e20',
  },
  badgeContador: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  textoContador: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  sinProductos: {
    fontSize: 14,
    color: '#757575',
    fontStyle: 'italic',
  },
  listaProductos: {
    gap: 6,
  },
  filaProducto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  nombreProducto: {
    fontSize: 15,
    fontWeight: '600',
    color: '#212121',
  },
  precioProducto: {
    fontSize: 14,
    color: '#2e7d32',
    fontWeight: '600',
  },
  cajaJson: {
    backgroundColor: '#f5f5f5',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  etiquetaJson: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#616161',
    marginBottom: 2,
  },
  textoJson: {
    fontSize: 11,
    color: '#424242',
    fontFamily: 'monospace',
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 15,
    marginTop: 40,
  },
});
