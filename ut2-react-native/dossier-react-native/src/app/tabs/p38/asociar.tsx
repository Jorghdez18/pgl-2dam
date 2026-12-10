import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  AsociacionDetalle,
  Casa,
  Propietario,
  asociarPropietarioCasa,
  eliminarAsociacionPropietarioCasa,
  listarAsociaciones,
  listarCasas,
  listarPropietarios,
} from '../../../db/catastroDb';

export default function AsociarScreen() {
  const [casas, setCasas] = useState<Casa[]>([]);
  const [propietarios, setPropietarios] = useState<Propietario[]>([]);
  const [asociaciones, setAsociaciones] = useState<AsociacionDetalle[]>([]);

  // Estados para guardar las selecciones (id numérico para propietario, string para casa)
  const [propSel, setPropSel] = useState<number | null>(null);
  const [casaSel, setCasaSel] = useState<string | null>(null);

  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarDatos = async () => {
    try {
      const [listaP, listaC, listaA] = await Promise.all([
        listarPropietarios(),
        listarCasas(),
        listarAsociaciones(),
      ]);
      setPropietarios(listaP);
      setCasas(listaC);
      setAsociaciones(listaA);
    } catch {
      setMensajeError('No se pudieron cargar los datos de la base de datos.');
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarDatos();
    }, [])
  );

  const guardarAsociacion = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    if (propSel === null || !casaSel) {
      setMensajeError('Selecciona un propietario y una casa antes de asociar.');
      return;
    }

    try {
      // Orden exacto de tu función: (propietarioId, casaRef)
      await asociarPropietarioCasa(propSel, casaSel);
      setMensajeOk('Propietario y casa asociados correctamente.');
      setPropSel(null);
      setCasaSel(null);
      await cargarDatos();
    } catch {
      setMensajeError('No se pudo asociar (puede que esta relación ya exista).');
    }
  };

  const borrarAsociacion = async (propietarioId: number, casaRef: string) => {
    setMensajeOk(null);
    setMensajeError(null);

    try {
      await eliminarAsociacionPropietarioCasa(propietarioId, casaRef);
      setMensajeOk('Asociación eliminada.');
      await cargarDatos();
    } catch {
      setMensajeError('No se pudo eliminar la asociación.');
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Asociar Casa a Propietario</Text>

        {/* 1. SELECTOR DE PROPIETARIO */}
        <Text style={styles.label}>1. Selecciona un propietario:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.selectorRow}
        >
          {propietarios.length === 0 ? (
            <Text style={styles.textoVacioChip}>No hay propietarios registrados</Text>
          ) : (
            propietarios.map((p) => {
              const seleccionado = propSel === p.id;
              return (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.chip, seleccionado && styles.chipActivo]}
                  onPress={() => setPropSel(p.id)}
                >
                  <Text style={[styles.chipTitulo, seleccionado && styles.textoBlanco]}>
                    {p.nombre}
                  </Text>
                  <Text style={[styles.chipSub, seleccionado && styles.textoBlanco]}>
                    ID: {p.id}
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>

        {/* 2. SELECTOR DE CASA */}
        <Text style={styles.label}>2. Selecciona un inmueble:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.selectorRow}
        >
          {casas.length === 0 ? (
            <Text style={styles.textoVacioChip}>No hay casas registradas</Text>
          ) : (
            casas.map((c) => {
              const seleccionada = casaSel === c.referencia_catastral;
              return (
                <TouchableOpacity
                  key={c.referencia_catastral}
                  style={[styles.chip, seleccionada && styles.chipActivo]}
                  onPress={() => setCasaSel(c.referencia_catastral)}
                >
                  <Text style={[styles.chipTitulo, seleccionada && styles.textoBlanco]}>
                    {c.referencia_catastral}
                  </Text>
                  <Text
                    style={[styles.chipSub, seleccionada && styles.textoBlanco]}
                    numberOfLines={1}
                  >
                    {c.direccion}
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>

        <TouchableOpacity style={styles.botonGuardar} onPress={guardarAsociacion}>
          <Ionicons name="link-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Vincular Propietario y Casa</Text>
        </TouchableOpacity>

        {mensajeOk && (
          <View style={styles.cajaOk}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#2e7d32" />
            <Text style={styles.textoOk}>{mensajeOk}</Text>
          </View>
        )}

        {mensajeError && (
          <View style={styles.cajaError}>
            <Ionicons name="alert-circle-outline" size={20} color="#c62828" />
            <Text style={styles.textoError}>{mensajeError}</Text>
          </View>
        )}
      </View>

      <Text style={styles.subtitulo}>Asociaciones actuales ({asociaciones.length})</Text>

      <FlatList
        data={asociaciones}
        keyExtractor={(item) => `${item.propietario_id}-${item.casa_ref}`}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.itemTarjeta}>
            <View style={styles.itemInfo}>
              <Text style={styles.refTexto}>
                {item.propietario_nombre} (ID: {item.propietario_id})
              </Text>
              <Text style={styles.dirTexto}>
                {item.casa_direccion} · {item.casa_ref}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => borrarAsociacion(item.propietario_id, item.casa_ref)}
              style={styles.botonEliminar}
            >
              <Ionicons name="trash-outline" size={20} color="#c62828" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay asociaciones registradas todavía.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 14,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    gap: 10,
    elevation: 2,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#37474f',
    marginTop: 4,
  },
  selectorRow: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#bbdefb',
    backgroundColor: '#fafafa',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 130,
    maxWidth: 190,
  },
  chipActivo: {
    backgroundColor: '#1565c0',
    borderColor: '#1565c0',
  },
  chipTitulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  chipSub: {
    fontSize: 12,
    color: '#546e7a',
  },
  textoBlanco: {
    color: '#ffffff',
  },
  textoVacioChip: {
    fontSize: 13,
    color: '#90a4ae',
    fontStyle: 'italic',
  },
  botonGuardar: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  cajaOk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 10,
  },
  textoOk: {
    flex: 1,
    color: '#1b5e20',
    fontSize: 13,
    fontWeight: '600',
  },
  cajaError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffebee',
    padding: 10,
    borderRadius: 10,
  },
  textoError: {
    flex: 1,
    color: '#c62828',
    fontSize: 13,
    fontWeight: '500',
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#37474f',
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  itemTarjeta: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  itemInfo: {
    flex: 1,
    gap: 4,
  },
  refTexto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  dirTexto: {
    fontSize: 14,
    color: '#212121',
  },
  botonEliminar: {
    padding: 6,
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
