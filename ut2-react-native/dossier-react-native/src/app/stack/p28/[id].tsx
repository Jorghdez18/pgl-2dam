import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { obtenerDetallePokemon, PokemonDetalle } from '../../../api/pokemon';

export default function DetallePokemonScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetalle | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarDetalle = async () => {
    if (!id) {
      setError('Identificador de Pokémon no válido.');
      setCargando(false);
      return;
    }

    try {
      setCargando(true);
      setError(null);
      const datos = await obtenerDetallePokemon(id);
      setPokemon(datos);
    } catch (err) {
      setError('No se pudo cargar la información del Pokémon.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDetalle();
  }, [id]);

  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#d32f2f" />
        <Text style={styles.textoEstado}>Consultando PokeAPI...</Text>
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.centrado}>
        <Ionicons name="alert-circle-outline" size={54} color="#d32f2f" />
        <Text style={styles.textoError}>{error ?? 'Pokémon no encontrado.'}</Text>
        <TouchableOpacity style={styles.botonVolver} onPress={() => router.back()}>
          <Text style={styles.textoBoton}>Volver a la lista</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.tarjeta}>
        <Text style={styles.numero}>#{String(pokemon.id).padStart(3, '0')}</Text>
        <Text style={styles.nombre}>{pokemon.nombre}</Text>

        {pokemon.imagen ? (
          <Image source={{ uri: pokemon.imagen }} style={styles.imagen} />
        ) : (
          <Ionicons name="image-outline" size={80} color="#bdbdbd" />
        )}

        <View style={styles.filaTipos}>
          {pokemon.tipos.map(tipo => (
            <View key={tipo} style={styles.chipTipo}>
              <Text style={styles.textoChip}>{tipo}</Text>
            </View>
          ))}
        </View>

        <View style={styles.cajaMedidas}>
          <View style={styles.medida}>
            <Text style={styles.valorMedida}>{pokemon.altura} m</Text>
            <Text style={styles.etiquetaMedida}>Altura</Text>
          </View>
          <View style={styles.separadorVertical} />
          <View style={styles.medida}>
            <Text style={styles.valorMedida}>{pokemon.peso} kg</Text>
            <Text style={styles.etiquetaMedida}>Peso</Text>
          </View>
        </View>

        <Text style={styles.subtitulo}>Habilidades</Text>
        <Text style={styles.textoNormal}>{pokemon.habilidades.join(', ')}</Text>

        <Text style={styles.subtitulo}>Estadísticas base</Text>
        <View style={styles.cajaStats}>
          {pokemon.estadisticas.map(stat => (
            <View key={stat.nombre} style={styles.filaStat}>
              <Text style={styles.nombreStat}>{stat.nombre}</Text>
              <Text style={styles.valorStat}>{stat.valor}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: '#f5f5f5',
  },
  textoEstado: {
    fontSize: 16,
    color: '#616161',
  },
  textoError: {
    fontSize: 16,
    color: '#c62828',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  scroll: {
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    gap: 10,
    elevation: 3,
  },
  numero: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#757575',
  },
  nombre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#212121',
    textTransform: 'capitalize',
  },
  imagen: {
    width: 170,
    height: 170,
    resizeMode: 'contain',
  },
  filaTipos: {
    flexDirection: 'row',
    gap: 8,
  },
  chipTipo: {
    backgroundColor: '#d32f2f',
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  textoChip: {
    color: '#ffffff',
    fontWeight: 'bold',
    textTransform: 'capitalize',
    fontSize: 13,
  },
  cajaMedidas: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginVertical: 6,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-around',
  },
  medida: {
    alignItems: 'center',
  },
  valorMedida: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#212121',
  },
  etiquetaMedida: {
    fontSize: 13,
    color: '#757575',
  },
  separadorVertical: {
    width: 1,
    height: 30,
    backgroundColor: '#bdbdbd',
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#d32f2f',
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  textoNormal: {
    fontSize: 15,
    color: '#424242',
    alignSelf: 'flex-start',
    textTransform: 'capitalize',
  },
  cajaStats: {
    width: '100%',
    gap: 6,
    marginTop: 4,
  },
  filaStat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fafafa',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eeeeee',
  },
  nombreStat: {
    fontSize: 14,
    color: '#424242',
    textTransform: 'capitalize',
  },
  valorStat: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#212121',
  },
  botonVolver: {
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
