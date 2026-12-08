import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Mascota } from '../data/mascotas';

type Props = {
  mascota: Mascota;
  onPress: () => void;
};

export default function MascotaCard({ mascota, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.tarjeta} onPress={onPress}>
      <View style={[styles.circuloIcono, { backgroundColor: mascota.color }]}>
        <Ionicons name={mascota.icono} size={26} color="#ffffff" />
      </View>

      <View style={styles.info}>
        <Text style={styles.nombre}>{mascota.nombre}</Text>
        <Text style={styles.subtitulo}>
          {mascota.especie} · {mascota.raza}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#757575" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2,
  },
  circuloIcono: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
  },
  subtitulo: {
    fontSize: 14,
    color: '#616161',
  },
});
