import { router } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import MascotaCard from '../../../../components/MascotaCard';
import { MASCOTAS } from '../../../../data/mascotas';

export default function ListadoMascotasScreen() {
  return (
    <View style={styles.contenedor}>
      <FlatList
        data={MASCOTAS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <MascotaCard
            mascota={item}
            onPress={() =>
              router.push({
                pathname: '/drawer/p26/mascotas/[id]',
                params: { id: item.id },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff8e1',
  },
  lista: {
    padding: 16,
    gap: 12,
  },
});
