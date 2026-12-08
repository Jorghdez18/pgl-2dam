import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { obtenerListaPokemon, PokemonResumen } from '../../../api/pokemon';
import PokemonCard from '../../../components/PokemonCard';

export default function ListaPokemonScreen() {
  const [pokemones, setPokemones] = useState<PokemonResumen[]>([]);
  const [filtro, setFiltro] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError(null);
      const lista = await obtenerListaPokemon(40);
      setPokemones(lista);
    } catch (err) {
      setError('Error de conexión. Comprueba tu red e inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const filtrados = pokemones.filter(p =>
    p.nombre.toLowerCase().includes(filtro.trim().toLowerCase())
  );

  return (
    <View style={styles.contenedor}>
      <View style={styles.buscador}>
        <Ionicons name="search" size={20} color="#757575" />
        <TextInput
          style={styles.input}
          placeholder="Buscar Pokémon por nombre..."
          value={filtro}
          onChangeText={setFiltro}
        />
        {filtro.length > 0 && (
          <TouchableOpacity onPress={() => setFiltro('')}>
            <Ionicons name="close-circle" size={20} color="#757575" />
          </TouchableOpacity>
        )}
      </View>

      {cargando ? (
        <View style={styles.centrado}>
          <ActivityIndicator size="large" color="#d32f2f" />
          <Text style={styles.textoEstado}>Cargando Pokémon...</Text>
        </View>
      ) : error ? (
        <View style={styles.centrado}>
          <Ionicons name="cloud-offline-outline" size={54} color="#d32f2f" />
          <Text style={styles.textoError}>{error}</Text>
          <TouchableOpacity style={styles.botonReintentar} onPress={cargarDatos}>
            <Text style={styles.textoBoton}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtrados}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              onPress={() =>
                router.push({
                  pathname: '/stack/p28/[id]',
                  params: { id: item.id },
                })
              }
            />
          )}
          ListEmptyComponent={
            <View style={styles.centradoVacio}>
              <Ionicons name="search-outline" size={48} color="#9e9e9e" />
              <Text style={styles.textoEstado}>
                No se encontraron Pokémon con ese nombre.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  buscador: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    margin: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  lista: {
    paddingHorizontal: 14,
    paddingBottom: 20,
    gap: 10,
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  centradoVacio: {
    alignItems: 'center',
    marginTop: 50,
    gap: 10,
  },
  textoEstado: {
    fontSize: 16,
    color: '#616161',
    textAlign: 'center',
  },
  textoError: {
    fontSize: 16,
    color: '#c62828',
    textAlign: 'center',
    fontWeight: '600',
  },
  botonReintentar: {
    backgroundColor: '#d32f2f',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
