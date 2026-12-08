import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from 'react-native';
import { buscarProductos, Producto } from '../../../db/tiendaDb';

export default function ConsultaProductosScreen() {
  const [nombreFiltro, setNombreFiltro] = useState('');
  const [precioMin, setPrecioMin] = useState('');
  const [precioMax, setPrecioMax] = useState('');
  const [ordenAsc, setOrdenAsc] = useState(false);
  const [productos, setProductos] = useState<Producto[]>([]);

  const ejecutarConsulta = useCallback(async () => {
    try {
      const lista = await buscarProductos({
        nombre: nombreFiltro,
        precioMin,
        precioMax,
        ordenAsc,
      });
      setProductos(lista);
    } catch {
      setProductos([]);
    }
  }, [nombreFiltro, precioMin, precioMax, ordenAsc]);

  useEffect(() => {
    ejecutarConsulta();
  }, [ejecutarConsulta]);

  useFocusEffect(
    useCallback(() => {
      ejecutarConsulta();
    }, [ejecutarConsulta])
  );

  return (
    <View style={styles.contenedor}>
      <View style={styles.panelFiltros}>
        <TextInput
          style={styles.input}
          placeholder="Buscar por nombre (subcadena)..."
          value={nombreFiltro}
          onChangeText={setNombreFiltro}
        />

        <View style={styles.filaPrecios}>
          <TextInput
            style={[styles.input, styles.inputPrecio]}
            placeholder="Precio mín (€)"
            keyboardType="decimal-pad"
            value={precioMin}
            onChangeText={setPrecioMin}
          />
          <TextInput
            style={[styles.input, styles.inputPrecio]}
            placeholder="Precio máx (€)"
            keyboardType="decimal-pad"
            value={precioMax}
            onChangeText={setPrecioMax}
          />
        </View>

        <View style={styles.filaOrden}>
          <Text style={styles.etiquetaOrden}>Ordenar por nombre (A - Z):</Text>
          <Switch
            value={ordenAsc}
            onValueChange={setOrdenAsc}
            thumbColor={ordenAsc ? '#2e7d32' : '#9e9e9e'}
          />
        </View>
      </View>

      <FlatList
        data={productos}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.tarjetaProducto}>
            <View style={styles.cabeceraItem}>
              <Text style={styles.nombreItem}>{item.nombre}</Text>
              <Text style={styles.precioItem}>{item.precio.toFixed(2)} €</Text>
            </View>

            <View style={styles.filaCategoria}>
              <Ionicons name="pricetag-outline" size={14} color="#2e7d32" />
              <Text style={styles.textoCategoria}>
                {item.categoria_nombre ? item.categoria_nombre : 'Sin categoría'}
              </Text>
            </View>

            <View style={styles.detallesItem}>
              <Text style={styles.stockItem}>Stock: {item.stock} uds.</Text>
              {item.descontinuado === 1 ? (
                <View style={styles.badgeDescontinuado}>
                  <Text style={styles.textoBadge}>Descontinuado</Text>
                </View>
              ) : (
                <View style={styles.badgeActivo}>
                  <Text style={styles.textoBadge}>Disponible</Text>
                </View>
              )}
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Ionicons name="basket-outline" size={44} color="#9e9e9e" />
            <Text style={styles.textoVacio}>
              No hay productos que coincidan con los filtros.
            </Text>
          </View>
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
  panelFiltros: {
    backgroundColor: '#ffffff',
    padding: 14,
    margin: 12,
    borderRadius: 14,
    gap: 10,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#c5e1a5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fafafa',
  },
  filaPrecios: {
    flexDirection: 'row',
    gap: 10,
  },
  inputPrecio: {
    flex: 1,
  },
  filaOrden: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiquetaOrden: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  lista: {
    paddingHorizontal: 12,
    paddingBottom: 20,
    gap: 8,
  },
  tarjetaProducto: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dcedc8',
    gap: 6,
  },
  cabeceraItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nombreItem: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#212121',
  },
  precioItem: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  filaCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  textoCategoria: {
    fontSize: 13,
    color: '#2e7d32',
    fontWeight: '600',
  },
  detallesItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stockItem: {
    fontSize: 13,
    color: '#616161',
  },
  badgeActivo: {
    backgroundColor: '#2e7d32',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  badgeDescontinuado: {
    backgroundColor: '#c62828',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  textoBadge: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  vacio: {
    alignItems: 'center',
    marginTop: 40,
    gap: 8,
  },
  textoVacio: {
    color: '#757575',
    fontSize: 14,
  },
});
