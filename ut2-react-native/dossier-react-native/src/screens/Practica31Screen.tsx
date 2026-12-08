import { Ionicons } from '@expo/vector-icons';
import { XMLParser } from 'fast-xml-parser';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

type NoticiaRSS = {
    id: string;
    titulo: string;
    enlace: string;
    fecha: string;
};

const URL_WEB_EJEMPLO = 'https://reactnative.dev';

const FUENTES_RSS = [
    { nombre: 'RTVE Noticias RSS', url: 'https://rtve.es' },
    { nombre: 'El País Portada RSS', url: 'https://elpais.com' },
    { nombre: '20 Minutos RSS', url: 'https://20minutos.es' },
    { nombre: 'El Mundo RSS', url: 'https://uecdn.es' },
];

const XML_RESPALDO = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Noticias Desarrollo Móvil</title>
    <item>
      <title>Documentación oficial de React Native</title>
      <link>https://reactnative.dev</link>
      <pubDate>Tue, 08 Dec 2026 10:00:00 GMT</pubDate>
    </item>
    <item>
      <title>Guía de Expo Router y navegación por archivos</title>
      <link>https://expo.dev</link>
      <pubDate>Tue, 08 Dec 2026 09:30:00 GMT</pubDate>
    </item>
    <item>
      <title>Uso de WebView en aplicaciones Expo</title>
      <link>https://expo.dev</link>
      <pubDate>Tue, 08 Dec 2026 09:00:00 GMT</pubDate>
    </item>
    <item>
      <title>Novedades del ecosistema React y TypeScript</title>
      <link>https://react.dev</link>
      <pubDate>Tue, 08 Dec 2026 08:30:00 GMT</pubDate>
    </item>
  </channel>
</rss>`;

export default function Practica31Screen() {
    const [modo, setModo] = useState<'rss' | 'web'>('rss');
    const [urlAbierta, setUrlAbierta] = useState<string | null>(null);
    const [noticias, setNoticias] = useState<NoticiaRSS[]>([]);
    const [fuenteActiva, setFuenteActiva] = useState('');
    const [cargando, setCargando] = useState(true);

    const parsearXML = (xmlTexto: string): NoticiaRSS[] => {
        const parser = new XMLParser({ ignoreAttributes: false });
        const objetoXML = parser.parse(xmlTexto);

        const itemsCrudos =
            objetoXML?.rss?.channel?.item ??
            objetoXML?.feed?.entry ??
            [];

        const listaItems = Array.isArray(itemsCrudos) ? itemsCrudos : [itemsCrudos];

        return listaItems
            .filter((item: any) => item && (item.title || item.link))
            .slice(0, 25)
            .map((item: any, idx: number) => {
                const tituloRaw = item.title?.['#text'] || item.title || 'Sin título';
                const linkRaw =
                    item.link?.['@_href'] ||
                    (Array.isArray(item.link) ? item.link[0]?.['@_href'] : item.link) ||
                    item.guid?.['#text'] ||
                    item.guid ||
                    '';

                return {
                    id: `${idx}-${String(tituloRaw).slice(0, 15)}`,
                    titulo: String(tituloRaw).replace(/<[^>]+>/g, '').trim(),
                    enlace: String(linkRaw).trim(),
                    fecha: item.pubDate
                        ? String(item.pubDate).slice(0, 16)
                        : item.updated
                            ? String(item.updated).slice(0, 10)
                            : '',
                };
            });
    };

    const cargarRSS = async () => {
        setCargando(true);
        let cargadas: NoticiaRSS[] = [];

        for (const fuente of FUENTES_RSS) {
            try {
                const controlador = new AbortController();
                const temporizador = setTimeout(() => controlador.abort(), 5000);

                const resp = await fetch(fuente.url, {
                    signal: controlador.signal,
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36',
                        Accept: 'application/rss+xml, application/xml, text/xml, */*',
                    },
                });

                clearTimeout(temporizador);

                if (!resp.ok) continue;

                const xmlTexto = await resp.text();
                const procesadas = parsearXML(xmlTexto);

                if (procesadas.length > 0) {
                    cargadas = procesadas;
                    setFuenteActiva(fuente.nombre);
                    break;
                }
            } catch {
                continue;
            }
        }

        if (cargadas.length === 0) {
            cargadas = parsearXML(XML_RESPALDO);
            setFuenteActiva('Feed XML Local (Respaldo)');
        }

        setNoticias(cargadas);
        setCargando(false);
    };

    useEffect(() => {
        cargarRSS();
    }, []);

    if (urlAbierta) {
        return (
            <SafeAreaView style={styles.contenedor}>
                <View style={styles.barraWeb}>
                    <TouchableOpacity
                        style={styles.botonCerrarWeb}
                        onPress={() => setUrlAbierta(null)}
                    >
                        <Ionicons name="arrow-back" size={20} color="#ffffff" />
                        <Text style={styles.textoCerrarWeb}>Volver</Text>
                    </TouchableOpacity>
                    <Text style={styles.urlTexto} numberOfLines={1}>
                        {urlAbierta}
                    </Text>
                </View>
                <WebView
                    source={{ uri: urlAbierta }}
                    style={styles.webview}
                    startInLoadingState
                    renderLoading={() => (
                        <View style={styles.loaderWeb}>
                            <ActivityIndicator size="large" color="#1565c0" />
                        </View>
                    )}
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.contenedor}>
            <Text style={styles.titulo}>Práctica 31: WebView y RSS</Text>

            <View style={styles.selectorModo}>
                <TouchableOpacity
                    style={[styles.tabBoton, modo === 'rss' && styles.tabActiva]}
                    onPress={() => setModo('rss')}
                >
                    <Ionicons
                        name="newspaper-outline"
                        size={18}
                        color={modo === 'rss' ? '#ffffff' : '#1565c0'}
                    />
                    <Text style={[styles.tabTexto, modo === 'rss' && styles.tabTextoActivo]}>
                        Noticias RSS
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.tabBoton, modo === 'web' && styles.tabActiva]}
                    onPress={() => setModo('web')}
                >
                    <Ionicons
                        name="globe-outline"
                        size={18}
                        color={modo === 'web' ? '#ffffff' : '#1565c0'}
                    />
                    <Text style={[styles.tabTexto, modo === 'web' && styles.tabTextoActivo]}>
                        Web React Native
                    </Text>
                </TouchableOpacity>
            </View>

            {modo === 'web' ? (
                <WebView
                    source={{ uri: URL_WEB_EJEMPLO }}
                    style={styles.webview}
                    startInLoadingState
                    renderLoading={() => (
                        <View style={styles.loaderWeb}>
                            <ActivityIndicator size="large" color="#1565c0" />
                        </View>
                    )}
                />
            ) : cargando ? (
                <View style={styles.centrado}>
                    <ActivityIndicator size="large" color="#1565c0" />
                    <Text style={styles.textoEstado}>Descargando y procesando XML...</Text>
                </View>
            ) : (
                <View style={styles.contenedorLista}>
                    <View style={styles.filaFuente}>
                        <Text style={styles.etiquetaFuente}>Fuente: {fuenteActiva}</Text>
                        <TouchableOpacity onPress={cargarRSS}>
                            <Ionicons name="refresh" size={20} color="#1565c0" />
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={noticias}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.lista}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.tarjetaNoticia}
                                onPress={() => {
                                    if (item.enlace) setUrlAbierta(item.enlace);
                                }}
                            >
                                <View style={styles.infoNoticia}>
                                    <Text style={styles.tituloNoticia}>{item.titulo}</Text>
                                    <Text style={styles.enlaceNoticia} numberOfLines={1}>
                                        {item.enlace}
                                    </Text>
                                    {item.fecha ? (
                                        <Text style={styles.fechaNoticia}>{item.fecha}</Text>
                                    ) : null}
                                </View>
                                <Ionicons name="open-outline" size={22} color="#1565c0" />
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    titulo: {
        fontSize: 21,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#212121',
        marginTop: 10,
        marginBottom: 8,
    },
    selectorModo: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginBottom: 10,
        backgroundColor: '#e3f2fd',
        borderRadius: 25,
        padding: 4,
        gap: 4,
    },
    tabBoton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 22,
        gap: 6,
    },
    tabActiva: {
        backgroundColor: '#1565c0',
    },
    tabTexto: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1565c0',
    },
    tabTextoActivo: {
        color: '#ffffff',
    },
    webview: {
        flex: 1,
    },
    loaderWeb: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    barraWeb: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1565c0',
        paddingHorizontal: 12,
        paddingVertical: 10,
        gap: 10,
    },
    botonCerrarWeb: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0d47a1',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
        gap: 6,
    },
    textoCerrarWeb: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 13,
    },
    urlTexto: {
        flex: 1,
        color: '#e3f2fd',
        fontSize: 12,
    },
    contenedorLista: {
        flex: 1,

    },
    filaFuente: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: 16,
        marginBottom: 6,
    },
    etiquetaFuente: {
        fontSize: 13,
        fontWeight: '600',
        color: '#616161',
    },
    lista: {
        paddingHorizontal: 16,
        paddingBottom: 20,
        gap: 10,
    },
    tarjetaNoticia: {
        backgroundColor: '#ffffff',
        padding: 14,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        elevation: 1,
    },
    infoNoticia: {
        flex: 1,
        gap: 4,
    },
    tituloNoticia: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#212121',
    },
    enlaceNoticia: {
        fontSize: 12,
        color: '#1565c0',
    },
    fechaNoticia: {
        fontSize: 11,
        color: '#757575',
    },
    centrado: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 12,
    },
    textoEstado: {
        fontSize: 15,
        color: '#616161',
    },
});