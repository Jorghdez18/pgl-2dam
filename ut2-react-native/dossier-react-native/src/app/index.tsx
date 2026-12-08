import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView style={styles.contenedor}>
      <ScrollView contentContainerStyle={styles.lista}>
        <Text style={styles.titulo}>Prácticas de React Native con Expo</Text>

        <Link href="/practica04" style={styles.enlace}>Práctica 4: Tres cajas</Link>
        <Link href="/practica05" style={styles.enlace}>Práctica 5: Flex dinámico</Link>
        <Link href="/practica06" style={styles.enlace}>Práctica 6: Componentes táctiles</Link>
        <Link href="/practica07" style={styles.enlace}>Práctica 7: Estilos por props</Link>
        <Link href="/practica08" style={styles.enlace}>Práctica 8: Círculos dinámicos</Link>
        <Link href="/practica09" style={styles.enlace}>Práctica 9: Alineación e imágenes</Link>
        <Link href="/practica091" style={styles.enlace}>Práctica 9.1: Imagen aleatoria</Link>
        <Link href="/practica10" style={styles.enlace}>Práctica 10: Calculadora</Link>
        <Link href="/practica11" style={styles.enlace}>Práctica 11: Calculadora con Hook</Link>
        <Link href="/practica12" style={styles.enlace}>Práctica 12: Color con confirmación</Link>
        <Link href="/practica13" style={styles.enlace}>Práctica 13: Introducir el color</Link>
        <Link href="/practica14" style={styles.enlace}>Práctica 14: Borde con Switch</Link>
        <Link href="/practica15" style={styles.enlace}>Práctica 15: Formulario de persona</Link>
        <Link href="/practica16" style={styles.enlace}>Práctica 16: Lista de productos</Link>
        <Link href="/practica17" style={styles.enlace}>Práctica 17: Tarjetas cálculo IMC</Link>
        <Link href="/practica18" style={styles.enlace}>Práctica 18: Diario de emociones</Link>
        <Link href="/practica19" style={styles.enlace}>Práctica 19: Insertar emoticonos</Link>
        <Link href="/stack/p20" style={styles.enlace}>Práctica 20: Primer Stack</Link>
        <Link href="/stack/p21" style={styles.enlace}>Práctica 21: Stack con parámetros</Link>
        <Link href="/stack/p22" style={styles.enlace}>Práctica 22: Personalizar cabecera</Link>
        <Link href="/drawer/p23" style={styles.enlace}>Práctica 23: Drawer Navigation</Link>
        <Link href="/drawer/p24" style={styles.enlace}>Práctica 24: Drawer con Tareas y About</Link>
        <Link href="/drawer/p25" style={styles.enlace}>Práctica 25: Personalizar Drawer</Link>
        <Link href="/drawer/p26" style={styles.enlace}>Práctica 26: Aplicación de mascotas</Link>
        <Link href="/tabs/p27" style={styles.enlace}>Práctica 27: Tabs combinadas con Stack</Link>
        <Link href="/stack/p28" style={styles.enlace}>Práctica 28: Pokédex (PokeAPI)</Link>
        <Link href="/practica29" style={styles.enlace}>Práctica 29: Localización del dispositivo</Link>
        <Link href="/practica30" style={styles.enlace}>Práctica 30: Historial de ubicaciones</Link>
        <Link href="/practica31" style={styles.enlace}>Práctica 31: WebView y noticias RSS</Link>
        <Link href="/practica32" style={styles.enlace}>Práctica 32: Guardar personas (SQLite)</Link>
        <Link href="/practica33" style={styles.enlace}>Práctica 33: Recuperar personas (SQLite)</Link>
        <Link href="/tabs/p34" style={styles.enlace}>Prácticas 34-36: Tienda y Categorías (SQLite)</Link>
        <Link href="/tabs/p38" style={styles.enlace}>Práctica 38: Propietarios y casas (N:M)</Link>


      </ScrollView> 
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  lista: {
    padding: 20,
    gap: 12,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  enlace: {
    backgroundColor: '#1565c0',
    color: '#ffffff',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
});
