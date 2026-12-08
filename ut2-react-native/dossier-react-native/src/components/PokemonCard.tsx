import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PokemonResumen } from '../api/pokemon';

type Props = {
  pokemon: PokemonResumen;
  onPress: () => void;
};

export default function PokemonCard({ pokemon, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.tarjeta} onPress={onPress}>
      <View style={styles.cajaImagen}>
        {pokemon.imagen ? (
          <Image source={{ uri: pokemon.imagen }} style={styles.imagen} />
        ) : (
          <Ionicons name="help-circle-outline" size={36} color="#9e9e9e" />
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.numero}>#{pokemon.id.padStart(3, '0')}</Text>
        <Text style={styles.nombre}>{pokemon.nombre}</Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#757575" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2,
  },
  cajaImagen: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagen: {
    width: 54,
    height: 54,
    resizeMode: 'contain',
  },
  info: {
    flex: 1,
  },
  numero: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#757575',
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    textTransform: 'capitalize',
  },
});
