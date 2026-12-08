import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

export default function FormularioTareaDrawerScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();

  const tareaExistente = id ? tareas.find(t => t.id === Number(id)) : undefined;

  const [texto, setTexto] = useState(tareaExistente ? tareaExistente.texto : '');
  const [completada, setCompletada] = useState(
    tareaExistente ? tareaExistente.completada : false
  );

  useEffect(() => {
    if (tareaExistente) {
      setTexto(tareaExistente.texto);
      setCompletada(tareaExistente.completada);
    }
  }, [tareaExistente]);

  const guardar = () => {
    const limpio = texto.trim();
    if (!limpio) {
      Alert.alert('Campo obligatorio', 'Escribe una descripción para la tarea.');
      return;
    }

    if (tareaExistente) {
      setTareas(actual =>
        actual.map(t =>
          t.id === tareaExistente.id ? { ...t, texto: limpio, completada } : t
        )
      );
    } else {
      const nueva = {
        id: Date.now(),
        texto: limpio,
        completada,
      };
      setTareas(actual => [nueva, ...actual]);
    }

    router.back();
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>
          {tareaExistente ? 'Editar Tarea' : 'Nueva Tarea'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Descripción de la tarea..."
          value={texto}
          onChangeText={setTexto}
          multiline
        />

        <View style={styles.filaSwitch}>
          <Text style={styles.etiqueta}>Completada:</Text>
          <Switch
            value={completada}
            onValueChange={setCompletada}
            thumbColor={completada ? '#2e7d32' : '#9e9e9e'}
          />
        </View>

        <TouchableOpacity style={styles.botonGuardar} onPress={guardar}>
          <Text style={styles.textoBoton}>Guardar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonCancelar}
          onPress={() => router.back()}
        >
          <Text style={styles.textoBoton}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 22,
    borderRadius: 16,
    gap: 14,
    elevation: 2,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bdbdbd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    minHeight: 80,
    backgroundColor: '#fafafa',
    textAlignVertical: 'top',
  },
  filaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  botonGuardar: {
    backgroundColor: '#2e7d32',
    paddingVertical: 13,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 4,
  },
  botonCancelar: {
    backgroundColor: '#757575',
    paddingVertical: 11,
    borderRadius: 25,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
