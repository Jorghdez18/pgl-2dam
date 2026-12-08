import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import {
    listarPropietariosConCasas,
    PropietarioConCasas,
} from '../../../db/catastroDb';

export default function ResumenCatastroScreen() {
  const [datos, setDatos] = useState<PropietarioConCasas[]>([]);

  useFocusEffect(
    useCallback(() => {
      listarPropietariosConCasas()
        .then(res => setDatos(res))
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
          <View style={styles.tarjeta}>
            <View style={styles.cabecera}>
              <Ionicons name="person-circle-outline" size={26} color="#1565c0" />
              <Text style={styles.nombre}>
                #{item.id} · {item.nombre}
              </Text>
              <View style={styles.badge}>
                <Text style={styles.textoBadge}>{item.casas.length} casas</Text>
              </View>
            </View>

            {item.casas.length === 0 ? (
              <Text style={styles.sinCasas}>Sin propiedades asociadas.</Text>
            ) : (
              <View style={styles.listaCasas}>
                {item.casas.map(c => (
                  <Text key={c.referencia_catastral} style={styles.itemCasa}>
                    • {c.referencia_catastral} — {c.direccion}
                  </Text>
                ))}
              </View>
            )}

            <View style={styles.cajaJson}>
              <Text style={styles.etiquetaJson}>JSON:</Text>
              <Text style={styles.textoJson}>{JSON.stringify(item.casas)}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay propietarios registrados.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  lista: {
    padding: 14,
    gap: 12,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#bbdefb',
    gap: 10,
    elevation: 2,
  },
  cabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e3f2fd',
    paddingBottom: 8,
  },
  nombre: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0d47a1',
  },
  badge: {
    backgroundColor: '#1565c0',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  textoBadge: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sinCasas: {
    fontSize: 14,
    color: '#757575',
    fontStyle: 'italic',
  },
  listaCasas: {
    gap: 4,
  },
  itemCasa: {
    fontSize: 14,
    color: '#212121',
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
