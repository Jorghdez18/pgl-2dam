import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { Mascota } from '../data/mascotas';

type Props = {
  mascota: Mascota;
};

export default function MascotaDetalle({ mascota }: Props) {
  return (
    <View style={styles.tarjeta}>
      <View style={[styles.cabeceraIcono, { backgroundColor: mascota.color }]}>
        <Ionicons name={mascota.icono} size={54} color="#ffffff" />
      </View>

      <Text style={styles.nombre}>{mascota.nombre}</Text>
      <Text style={styles.especie}>
        {mascota.especie} - {mascota.raza}
      </Text>

      <View style={styles.cajaDatos}>
        <View style={styles.filaDato}>
          <Text style={styles.etiqueta}>Edad:</Text>
          <Text style={styles.valor}>{mascota.edad}</Text>
        </View>
        <View style={styles.filaDato}>
          <Text style={styles.etiqueta}>Peso:</Text>
          <Text style={styles.valor}>{mascota.peso}</Text>
        </View>
      </View>

      <Text style={styles.descripcion}>{mascota.descripcion}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    gap: 12,
    width: '100%',
    elevation: 3,
  },
  cabeceraIcono: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  nombre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#212121',
  },
  especie: {
    fontSize: 16,
    fontWeight: '600',
    color: '#616161',
  },
  cajaDatos: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    marginVertical: 6,
  },
  filaDato: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  etiqueta: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#424242',
  },
  valor: {
    fontSize: 15,
    color: '#212121',
  },
  descripcion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
    lineHeight: 22,
  },
});
