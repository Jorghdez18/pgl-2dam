import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

export default function ListaTareasP25Screen() {
  const { tareas, setTareas } = useTareas();

  const alternarCompletada = (id: number) => {
    setTareas(actual =>
      actual.map(t => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };

  const eliminarTarea = (id: number) => {
    Alert.alert('Eliminar tarea', '¿Deseas eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => setTareas(actual => actual.filter(t => t.id !== id)),
      },
    ]);
  };

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={tareas}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.tarjeta}>
            <TouchableOpacity
              style={styles.zonaCheck}
              onPress={() => alternarCompletada(item.id)}
            >
              <Ionicons
                name={item.completada ? 'checkbox' : 'square-outline'}
                size={26}
                color={item.completada ? '#0b776a' : '#757575'}
              />
              <Text
                style={[
                  styles.textoTarea,
                  item.completada && styles.textoCompletado,
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={styles.botonIcono}
                onPress={() =>
                  router.push({
                    pathname: '/drawer/p25/tareas/formulario',
                    params: { id: String(item.id) },
                  })
                }
              >
                <Ionicons name="create-outline" size={22} color="#0b776a" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botonIcono}
                onPress={() => eliminarTarea(item.id)}
              >
                <Ionicons name="trash-outline" size={22} color="#c62828" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay tareas pendientes.</Text>
        }
      />

      <TouchableOpacity
        style={styles.botonNueva}
        onPress={() => router.push('/drawer/p25/tareas/formulario')}
      >
        <Ionicons name="add" size={24} color="#ffffff" />
        <Text style={styles.textoBotonNueva}>Nueva tarea</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f3f8f7',
  },
  lista: {
    padding: 16,
    gap: 10,
    paddingBottom: 90,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#b2dfdb',
    elevation: 1,
  },
  zonaCheck: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingRight: 8,
  },
  textoTarea: {
    flex: 1,
    fontSize: 16,
    color: '#212121',
  },
  textoCompletado: {
    textDecorationLine: 'line-through',
    color: '#9e9e9e',
  },
  acciones: {
    flexDirection: 'row',
    gap: 6,
  },
  botonIcono: {
    padding: 6,
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 15,
    marginTop: 40,
  },
  botonNueva: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#0b776a',
    paddingVertical: 14,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    elevation: 4,
  },
  textoBotonNueva: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});