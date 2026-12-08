#  Dossier react-native:


* **Módulo:** Programación Multimedia y Dispositivos Móviles (PGL - 2º DAM)
* **Unidad:** UT2 - React Native
* **Alumno/a:** Jorge Hernández Pérez
* **Fecha:** 12/11/2026

---

#  Tarea 1:

## 🎯 1. Objetivo de la tarea
Crear un "hola mundo" con expo para despues usar un emulador de un telefono móvil y asi representar en la pantalla nuestro mensaje

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación / Configuración:** Creación del proyecto en la terminal con npx
2. **Implementación:** Sustituimos el código del index.tsx para poder representar el mensaje en su pantalla
3. **Pruebas:** Ejecución en emulador Android / dispositivo físico con Expo Go, logeandonos en expo y configurándolo.

---

## 💻 3. Código Implementado

```jsx
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.pantalla}>
      <Text>¡Hola mundo! Soy Jorge</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    alignItems: 'center',
    backgroundColor: 'lightpink',
    flex: 1,
    justifyContent: 'center',
  },
});
```

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/cap1.png)

---


#  Tarea 2:


## 🎯 1. Objetivo de la tarea
Creación de dos botones, uno que incremente y otro que descremente, además de cambiar el estilo de los botones y de algunos elementos.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Edición:** Edición de la pantalla principal de la aplciación para que muestre lo que deseemos.
2. **Implementación:** Implementamos funciones que hagan las funciones que buscamos para completar la actividad.
3. **Pruebas:** Ejecución en emulador Android

---

## 💻 3. Código Implementado

```jsx
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ContadorScreen() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.contenedorPrincipal}>
      <View style={styles.caja}>
        <Text style={styles.texto}>Contador: {contador}</Text>
        
        <View style={styles.filaBotones}>
          <Button 
            title="Decrementar" 
            color="#d9534f"
            onPress={() => setContador(n => n - 1)} 
          />
          <Button 
            title="Incrementar" 
            color="#5cb85c"
            onPress={() => setContador(n => n + 1)} 
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  caja: {
    alignItems: 'center',
    backgroundColor: '#e3f2fd', 
    borderColor: '#1976d2',    
    borderWidth: 2,
    borderRadius: 15,         
    padding: 25,
    gap: 15,
  },
  texto: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  filaBotones: {
    flexDirection: 'row',      
    gap: 12,                   
  },
});


```
---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier2.png)

---

#  Tarea 3:


## 🎯 1. Objetivo de la tarea
Separar las últimas dos actividades en pantallas diferentes dentro de la carpeta src/screens

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación / Configuración:** Creación de la carpeta screens dentro de src, y de los archivos HolaMundo.tsx e InicioScreen.tsx.
2. **Implementación:**Implementamos el código de cada pantalla dentro de su respectivo archivo

---


## 📸 3. Resultado (Capturas de pantalla)

![](./img/dossier3.png)

---

#  Tarea 4:


## 🎯 1. Objetivo de la tarea
Comprender el funcionamiento básico de Flexbox en React Native y aprender a crear componentes reutilizables.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación :** Creación del componente caja.tsx para no tener que repetir código, además de la pantalla PincipalScreen.tsx
2. **Implementación:** Creamos el código para ambos arvhivos y dentro de index.tsx actualizamos para que se vea la patalla nueva.
3. **Pruebas:** Ejecución en emulador Android
---

## 💻 3. Código Implementado


```jsx
import { StyleSheet, Text, View } from 'react-native';
import Caja from '../components/Caja';

export default function PrincipalScreen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Contenedor Principal</Text>
      
      <View style={styles.escenario}>
        <Caja nombre="Caja 1" bg="#e53935" />
        <Caja nombre="Caja 2" bg="#1e88e5" />
        <Caja nombre="Caja 3" bg="#43a047" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  escenario: {
    flex: 1,
    justifyContent: 'space-around', 
    alignItems: 'center',          
    backgroundColor: '#e0e0e0',
    margin: 16,
    borderRadius: 12,
  },
});

```

```jsx
import { StyleSheet, Text, View } from 'react-native';

type Props = { 
  nombre: string; 
  bg?: string; 
};

export default function Caja({ nombre, bg = 'green' }: Props) {
  return (
    <View style={[styles.caja, { backgroundColor: bg }]}>
      <Text style={styles.texto}>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { 
    height: 100, 
    width: 100, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderRadius: 8,
  },
  texto: {
    color: 'white',
    fontWeight: 'bold',
  },
});

```

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier4.png)

---

#  Tarea 5:


## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es comprender cómo la propiedad flex reparte dinámicamente el espacio disponible entre elementos hermanos dentro de un contenedor en React Native.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del nuevo componente `CajaFlex.tsx` (una variante sin altura fija para que `flex` pueda actuar libremente) y de la pantalla `Practica5Screen.tsx` para mantener el ejercicio independiente y consultable.
2. **Implementación:** Programamos la lógica de estado individual (`useState`) con los botones para incrementar y decrementar `valorFlex` (limitado a un mínimo de `0` con `Math.max`), montamos las tres cajas en `Practica5Screen.tsx` y actualizamos `index.tsx` para mostrar esta pantalla.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando cómo se reorganiza y reparte proporcionalmente el espacio entre las tres cajas al pulsar los botones.

---

## 💻 3. Código Implementado


```jsx
import { StyleSheet, Text, View } from 'react-native';
import CajaFlex from '../components/CajaFlex';

export default function Practica5Screen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 5: Reparto con Flex</Text>

      <View style={styles.escenario}>
        <CajaFlex nombre="Caja 1" bg="#e53935" />
        <CajaFlex nombre="Caja 2" bg="#1e88e5" />
        <CajaFlex nombre="Caja 3" bg="#43a047" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  escenario: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    margin: 16,
    padding: 10,
    borderRadius: 12,
  },
});


```

```jsx
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

type Props = {
  nombre: string;
  bg?: string;
};

export default function CajaFlex({ nombre, bg = '#43a047' }: Props) {
  const [valorFlex, setValorFlex] = useState(1);

  return (
    <View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }]}>
      <Text style={styles.texto}>
        {nombre} — flex: {valorFlex}
      </Text>

      <View style={styles.filaBotones}>
        <Button
          title="-"
          color="#212121"
          onPress={() => setValorFlex(n => Math.max(0, n - 1))}
        />
        <Button
          title="+"
          color="#212121"
          onPress={() => setValorFlex(n => n + 1)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    width: '90%',
    minHeight: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    padding: 8,
    marginVertical: 4,
  },
  texto: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 6,
  },
  filaBotones: {
    flexDirection: 'row',
    gap: 15,
  },
});


```

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier5.png)

---

#  Tarea 6:


## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es comprender las diferencias entre los componentes táctiles TouchableOpacity y TouchableHighlight en React Native frente a los botones nativos tradicionales

---
## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del nuevo componente `CajaTouchable.tsx` (sustituyendo los botones nativos por contenedores táctiles personalizados) y de la pantalla `Practica6Screen.tsx` para conservar las prácticas anteriores consultables.
2. **Implementación:** Programamos el botón de decremento con `TouchableOpacity` (reduciendo su opacidad al pulsar) y el de incremento con `TouchableHighlight` (aplicando `underlayColor` y disparando una ventana emergente con `Alert.alert`), montamos las tres cajas en `Practica6Screen.tsx` y actualizamos `index.tsx` para mostrar esta pantalla.
3. **Pruebas:** Ejecución en el emulador de Android Studio verificando el efecto visual de cada componente táctil, el lanzamiento de la alerta al sumar y el reparto proporcional de espacio en pantalla.

---

## 💻 3. Código Implementado


```jsx

import { StyleSheet, Text, View } from 'react-native';
import CajaTouchable from '../components/CajaTouchable';

export default function Practica6Screen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 6: Componentes Táctiles</Text>

      <View style={styles.escenario}>
        <CajaTouchable nombre="Caja 1" bg="#e53935" />
        <CajaTouchable nombre="Caja 2" bg="#1e88e5" />
        <CajaTouchable nombre="Caja 3" bg="#43a047" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  escenario: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    margin: 16,
    padding: 10,
    borderRadius: 12,
  },
});


```

```jsx

import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native';

type Props = {
  nombre: string;
  bg?: string;
};

export default function CajaTouchable({ nombre, bg = '#43a047' }: Props) {
  const [valorFlex, setValorFlex] = useState(1);

  const manejarIncremento = () => {
    setValorFlex(n => n + 1);
    Alert.alert('Flex aumentado', `${nombre} ahora tiene flex: ${valorFlex + 1}`);
  };

  return (
    <View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }]}>
      <Text style={styles.texto}>
        {nombre} — flex: {valorFlex}
      </Text>

      <View style={styles.filaBotones}>
        <TouchableOpacity
          style={styles.botonRestar}
          activeOpacity={0.6}
          onPress={() => setValorFlex(n => Math.max(0, n - 1))}
        >
          <Text style={styles.textoBoton}>-1 Flex</Text>
        </TouchableOpacity>

        <TouchableHighlight
          style={styles.botonSumar}
          underlayColor="#1b5e20"
          onPress={manejarIncremento}
        >
          <Text style={styles.textoBoton}>+1 Flex</Text>
        </TouchableHighlight>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    width: '90%',
    minHeight: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    padding: 10,
    marginVertical: 4,
  },
  texto: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  filaBotones: {
    flexDirection: 'row',
    gap: 15,
  },
  botonRestar: {
    backgroundColor: '#212121',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'white',
  },
  botonSumar: {
    backgroundColor: '#004d40',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'white',
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});


```

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier6.png)

---

#  Tarea 7:


## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a personalizar la apariencia de componentes reutilizables en React Native mediante el envío de estilos como propiedades (Props), utilizando el tipado StyleProp<ViewStyle> de TypeScript

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del nuevo componente `CajaEstilo.tsx` preparado para recibir estilos externos mediante la propiedad tipada `style?: StyleProp<ViewStyle>`, junto con la pantalla `Practica7Screen.tsx`.
2. **Implementación:** Combinamos los estilos por defecto con los recibidos mediante el array `[styles.porDefecto, style]`, instanciamos en `Practica7Screen.tsx` las tres cajas (`Caja A`, `Caja B` con esquinas redondeadas y borde grueso, y `Caja C` personalizada) y actualizamos `index.tsx` para visualizarla.
3. **Pruebas:** Ejecución en el emulador de Android Studio verificando que cada caja aplica correctamente sus estilos personalizados sobrescribiendo los valores base sin duplicar código.

---

## 💻 3. Código Implementado

```jsx
import { StyleSheet, Text, View } from 'react-native';
import CajaEstilo from '../components/CajaEstilo';

export default function Practica7Screen() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 7: Estilos por Props</Text>

      <View style={styles.escenario}>
        {/* Caja A: conserva el estilo por defecto */}
        <CajaEstilo nombre="Caja A" />

        {/* Caja B: esquinas redondeadas y borde diferente */}
        <CajaEstilo
          nombre="Caja B"
          style={{
            backgroundColor: '#e53935',
            borderRadius: 20,
            borderWidth: 7,
            borderColor: '#ffcdd2',
          }}
        />

        {/* Caja C: otro estilo personalizado */}
        <CajaEstilo
          nombre="Caja C"
          style={{
            backgroundColor: '#43a047',
            borderRadius: 50,
            borderWidth: 4,
            borderColor: '#1b5e20',
            width: 200,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  escenario: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    margin: 16,
    padding: 15,
    borderRadius: 12,
  },
});


```

```jsx
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  nombre: string;
  style?: StyleProp<ViewStyle>;
};

export default function CajaEstilo({ nombre, style }: Props) {
  return (
    <View style={[styles.porDefecto, style]}>
      <Text style={styles.texto}>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  porDefecto: {
    height: 110,
    width: 150,
    backgroundColor: '#1976d2',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0d47a1',
  },
  texto: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
});


```
---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier7.png)

---
# Tarea 8:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es comprender el funcionamiento de las propiedades `flexDirection` y `flexWrap` de Flexbox para controlar la dirección y el desbordamiento de elementos dinámicos en React Native.
---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica8Screen.tsx` partiendo de un escenario vacío y preparando los estados necesarios para almacenar los colores de los círculos (`colores`), la dirección (`row` / `column`) y el ajuste de línea (`wrap` / `nowrap`).
2. **Implementación:** Programamos tres botones personalizados con `TouchableOpacity` para añadir círculos de color variable (asegurando con `Math.min(255, valor)` que los tonos RGB no superen el límite) y alternar las propiedades Flexbox en tiempo real, actualizando `index.tsx` para mostrar la pantalla.
3. **Pruebas:** Ejecución en el emulador de Android Studio añadiendo múltiples círculos y comprobando cómo se reorganizan o saltan de fila y columna al alternar entre `row`, `column`, `wrap` y `nowrap`.

---

## 💻 3. Código Implementado

```jsx
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Practica8Screen() {
  const [colores, setColores] = useState<string[]>([]);
  const [direccion, setDireccion] = useState<'row' | 'column'>('row');
  const [envoltura, setEnvoltura] = useState<'wrap' | 'nowrap'>('wrap');

  const anadirCirculo = () => {
    const indice = colores.length;
    // Calculamos valores RGB progresivos y limitados a 255
    const r = Math.min(255, (indice * 35) % 260);
    const g = Math.min(255, 80 + ((indice * 25) % 180));
    const b = Math.min(255, 220 - ((indice * 20) % 200));

    const nuevoColor = `rgb(${r}, ${g}, ${b})`;
    setColores(prev => [...prev, nuevoColor]);
  };

  const alternarDireccion = () => {
    setDireccion(prev => (prev === 'row' ? 'column' : 'row'));
  };

  const alternarEnvoltura = () => {
    setEnvoltura(prev => (prev === 'wrap' ? 'nowrap' : 'wrap'));
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 8: Círculos Dinámicos</Text>

      <View style={styles.panelControles}>
        <TouchableOpacity style={styles.botonAnadir} onPress={anadirCirculo}>
          <Text style={styles.textoBoton}>+ Círculo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonControl} onPress={alternarDireccion}>
          <Text style={styles.textoBoton}>Dir: {direccion}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonControl} onPress={alternarEnvoltura}>
          <Text style={styles.textoBoton}>Wrap: {envoltura}</Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.escenario,
          { flexDirection: direccion, flexWrap: envoltura },
        ]}
      >
        {colores.map((color, index) => (
          <View
            key={index}
            style={[styles.circulo, { backgroundColor: color }]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  panelControles: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  botonAnadir: {
    backgroundColor: '#2e7d32',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  botonControl: {
    backgroundColor: '#1565c0',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  escenario: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    margin: 16,
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  circulo: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});


```
---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier8.png)

---

# Tarea 9:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a controlar la distribución y alineación de elementos mediante las propiedades `justifyContent` y `alignItems` de Flexbox, combinadas con entradas de texto controladas (`TextInput`) validadas con tipos unión en TypeScript y la carga de imágenes locales (`require`) y remotas (`uri`) con el componente `Image`.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica9Screen.tsx` definiendo tipos unión en TypeScript (`JustifyValido` y `AlignValido`) para garantizar que solo se apliquen valores admitidos por los estilos de Flexbox.
2. **Implementación:** Programamos un campo `TextInput` controlado que valida en tiempo real el valor escrito para `justifyContent`, una fila de botones personalizados para alternar `alignItems`, un indicador de las alineaciones activas y un escenario con `flexWrap: 'nowrap'` que contiene tres componentes `Image` (una imagen local con `require` y dos remotas mediante `uri`), actualizando `index.tsx` para mostrar la pantalla.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que las tres imágenes se cargan correctamente y se redistribuyen sobre ambos ejes al escribir valores válidos en el campo de texto o pulsar los botones de alineación.


---

## 💻 3. Código Implementado

```jsx
import { useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type JustifyValido =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';

type AlignValido = 'flex-start' | 'center' | 'flex-end' | 'stretch';

const VALORES_JUSTIFY: JustifyValido[] = [
  'flex-start',
  'flex-end',
  'center',
  'space-between',
  'space-around',
  'space-evenly',
];

const VALORES_ALIGN: AlignValido[] = [
  'flex-start',
  'center',
  'flex-end',
  'stretch',
];

export default function Practica9Screen() {
  const [textoInput, setTextoInput] = useState('center');
  const [justifyActivo, setJustifyActivo] = useState<JustifyValido>('center');
  const [alignActivo, setAlignActivo] = useState<AlignValido>('center');

  const manejarCambioTexto = (texto: string) => {
    setTextoInput(texto);
    const limpio = texto.trim().toLowerCase() as JustifyValido;

    if (VALORES_JUSTIFY.includes(limpio)) {
      setJustifyActivo(limpio);
    }
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 9: Alineación e Imágenes</Text>

      {/* Panel de controles */}
      <View style={styles.panelControles}>
        <Text style={styles.etiqueta}>
          justifyContent (center, space-around, space-between, flex-start, flex-end):
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe un valor válido..."
          value={textoInput}
          onChangeText={manejarCambioTexto}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.etiqueta}>alignItems:</Text>
        <View style={styles.filaBotones}>
          {VALORES_ALIGN.map(opcion => (
            <TouchableOpacity
              key={opcion}
              style={[
                styles.boton,
                alignActivo === opcion && styles.botonActivo,
              ]}
              onPress={() => setAlignActivo(opcion)}
            >
              <Text style={styles.textoBoton}>{opcion}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.estadoActivo}>
          Activos → justifyContent: "{justifyActivo}" | alignItems: "{alignActivo}"
        </Text>
      </View>

      <View
        style={[
          styles.escenario,
          {
            justifyContent: justifyActivo,
            alignItems: alignActivo,
          },
        ]}
      >
                <Image
          source={require('../../assets/images/icon.png')}
          style={styles.imagen}
          resizeMode="contain"
        />

        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.imagen}
          resizeMode="contain"
        />

        <Image
          source={{ uri: 'https://githubusercontent.com' }}
          style={styles.imagen}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 45,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  panelControles: {
    paddingHorizontal: 16,
    gap: 8,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
  },
  filaBotones: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  boton: {
    backgroundColor: '#546e7a',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 16,
  },
  botonActivo: {
    backgroundColor: '#1565c0',
  },
  textoBoton: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  estadoActivo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1565c0',
    marginTop: 4,
    textAlign: 'center',
  },
  escenario: {
    flex: 1,
    flexDirection: 'column',
    flexWrap: 'nowrap',
    backgroundColor: '#e0e0e0',
    margin: 16,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#bdbdbd',
  },
  imagen: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
});


```
---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier9.png)

---

# Tarea 9.1:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a seleccionar y mostrar imágenes locales de forma dinámica mediante una colección estática de llamadas a `require`, gestionando la posición activa con `useState` y selección aleatoria con `Math.random()`.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica9-1Screen.tsx` utilizando `SafeAreaView` de `react-native-safe-area-context` como contenedor principal y preparando un array previo de objetos con rutas estáticas mediante `require`.
2. **Implementación:** Programamos un estado `indice` con `useState` y un botón personalizado (`TouchableOpacity`) que calcula una posición aleatoria mediante `Math.floor(Math.random() * imagenes.length)` para actualizar la imagen y su nombre en pantalla, conectando después la vista en `index.tsx`.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que la interfaz respeta los márgenes superiores del dispositivo y que al pulsar el botón se alternan aleatoriamente las distintas imágenes locales.
4. 
---

## 💻 3. Código Implementado

```jsx

import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Lista previa con llamadas estáticas a require (ajusta los nombres a los archivos reales de tu carpeta assets)
const imagenes = [
  { nombre: 'Icono App', source: require('../../assets/images/icon.png') },
  { nombre: 'React Logo', source: require('../../assets/images/react-logo.png') },
  { nombre: 'Splash Icon', source: require('../../assets/images/splash-icon.png') },
];

export default function Practica9_1Screen() {
  const [indice, setIndice] = useState(0);

  const elegirAleatoria = () => {
    const nuevoIndice = Math.floor(Math.random() * imagenes.length);
    setIndice(nuevoIndice);
  };

  const elegida = imagenes[indice];

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 9.1: Imagen Aleatoria</Text>

      <View style={styles.escenario}>
        <Image
          source={elegida.source}
          style={styles.imagen}
          resizeMode="contain"
        />
        <Text style={styles.nombreImagen}>
          Mostrando: {elegida.nombre} (Índice: {indice})
        </Text>

        <TouchableOpacity style={styles.boton} onPress={elegirAleatoria}>
          <Text style={styles.textoBoton}>Elegir imagen aleatoria</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  escenario: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    gap: 20,
  },
  imagen: {
    width: 150,
    height: 150,
    borderRadius: 12,
  },
  nombreImagen: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  boton: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});


```
---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier91.png)

---

# Tarea 10:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es construir una calculadora funcional en React Native aplicando propiedades avanzadas de layout con Flexbox (`gap` y filas horizontales), componentes reutilizables creados con `TouchableOpacity` y adaptación automática de texto mediante `numberOfLines` y `adjustsFontSizeToFit`.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del componente reutilizable `TeclaCalculadora.tsx` (basado en `TouchableOpacity` y configurable mediante propiedades de color, etiqueta y ancho doble) y de la pantalla `CalculadoraScreen.tsx` protegida con `SafeAreaView`.
2. **Implementación:** Programamos la lógica de cálculo mediante estados independientes (`actual`, `anterior` y `operacion`) utilizando un bloque `switch` seguro para resolver sumas, restas, multiplicaciones y divisiones, configurando el visor con `numberOfLines={1}` y `adjustsFontSizeToFit` y actualizando `index.tsx` para mostrar la aplicación.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando las operaciones básicas, el borrado de dígitos, el control de división entre cero y el ajuste automático del tamaño de fuente al introducir números largos.

## 💻 3. Código Implementado

```jsx
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TeclaCalculadora from '../components/TeclaCalculadora';

type Operacion = '+' | '-' | '×' | '÷' | null;

export default function CalculadoraScreen() {
  const [actual, setActual] = useState('0');
  const [anterior, setAnterior] = useState<string | null>(null);
  const [operacion, setOperacion] = useState<Operacion>(null);
  const [reiniciarVisor, setReiniciarVisor] = useState(false);

  const pulsarNumero = (num: string) => {
    if (reiniciarVisor) {
      setActual(num);
      setReiniciarVisor(false);
      return;
    }

    if (num === '.' && actual.includes('.')) return;

    if (actual === '0' && num !== '.') {
      setActual(num);
    } else {
      setActual(actual + num);
    }
  };

  const limpiar = () => {
    setActual('0');
    setAnterior(null);
    setOperacion(null);
    setReiniciarVisor(false);
  };

  const borrarUltimo = () => {
    if (reiniciarVisor) return;
    if (actual.length === 1 || (actual.length === 2 && actual.startsWith('-'))) {
      setActual('0');
    } else {
      setActual(actual.slice(0, -1));
    }
  };

  const cambiarSigno = () => {
    if (actual === '0') return;
    setActual(actual.startsWith('-') ? actual.slice(1) : '-' + actual);
  };

  const calcularResultado = (a: number, b: number, op: Operacion): string => {
    switch (op) {
      case '+':
        return String(a + b);
      case '-':
        return String(a - b);
      case '×':
        return String(a * b);
      case '÷':
        return b === 0 ? 'Error' : String(Number((a / b).toFixed(6)));
      default:
        return String(b);
    }
  };

  const seleccionarOperacion = (op: Operacion) => {
    if (anterior !== null && operacion && !reiniciarVisor) {
      const resultado = calcularResultado(Number(anterior), Number(actual), operacion);
      setActual(resultado);
      setAnterior(resultado === 'Error' ? null : resultado);
    } else {
      setAnterior(actual);
    }
    setOperacion(op);
    setReiniciarVisor(true);
  };

  const pulsarIgual = () => {
    if (anterior === null || !operacion) return;
    const resultado = calcularResultado(Number(anterior), Number(actual), operacion);
    setActual(resultado);
    setAnterior(null);
    setOperacion(null);
    setReiniciarVisor(true);
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      {/* Visor de resultados */}
      <View style={styles.visor}>
        <Text style={styles.subtitulo}>
          {anterior !== null && operacion ? `${anterior} ${operacion}` : ''}
        </Text>
        <Text
          style={styles.resultado}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {actual}
        </Text>
      </View>

      <View style={styles.teclado}>
        <View style={styles.fila}>
          <TeclaCalculadora etiqueta="C" onPress={limpiar} bg="#a5a5a5" colorTexto="#000" />
          <TeclaCalculadora etiqueta="+/-" onPress={cambiarSigno} bg="#a5a5a5" colorTexto="#000" />
          <TeclaCalculadora etiqueta="DEL" onPress={borrarUltimo} bg="#a5a5a5" colorTexto="#000" />
          <TeclaCalculadora etiqueta="÷" onPress={() => seleccionarOperacion('÷')} bg="#ff9f0a" />
        </View>

        <View style={styles.fila}>
          <TeclaCalculadora etiqueta="7" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="8" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="9" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="×" onPress={() => seleccionarOperacion('×')} bg="#ff9f0a" />
        </View>

        <View style={styles.fila}>
          <TeclaCalculadora etiqueta="4" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="5" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="6" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="-" onPress={() => seleccionarOperacion('-')} bg="#ff9f0a" />
        </View>

        <View style={styles.fila}>
          <TeclaCalculadora etiqueta="1" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="2" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="3" onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="+" onPress={() => seleccionarOperacion('+')} bg="#ff9f0a" />
        </View>

        <View style={styles.fila}>
          <TeclaCalculadora etiqueta="0" onPress={pulsarNumero} doble />
          <TeclaCalculadora etiqueta="." onPress={pulsarNumero} />
          <TeclaCalculadora etiqueta="=" onPress={pulsarIgual} bg="#ff9f0a" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  visor: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  subtitulo: {
    color: '#8e8e93',
    fontSize: 24,
    marginBottom: 4,
  },
  resultado: {
    color: '#ffffff',
    fontSize: 72,
    fontWeight: '300',
  },
  teclado: {
    gap: 12,
  },
  fila: {
    flexDirection: 'row',
    gap: 12,
  },
});

```
```jsx
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  etiqueta: string;
  onPress: (valor: string) => void;
  bg?: string;
  colorTexto?: string;
  doble?: boolean;
};

export default function TeclaCalculadora({
  etiqueta,
  onPress,
  bg = '#333333',
  colorTexto = '#ffffff',
  doble = false,
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.tecla,
        { backgroundColor: bg },
        doble && styles.teclaDoble,
      ]}
      activeOpacity={0.7}
      onPress={() => onPress(etiqueta)}
    >
      <Text style={[styles.texto, { color: colorTexto }]}>{etiqueta}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tecla: {
    flex: 1,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teclaDoble: {
    flex: 2.15,
  },
  texto: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});

```
---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier10.png)

---

# Tarea 11:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es reorganizar la estructura del proyecto utilizando Expo Router para mantener todas las prácticas accesibles desde un índice principal y separar la lógica de negocio de la interfaz de usuario. Para ello, se extraen los estados y funciones matemáticas de la calculadora a un hook personalizado (`useCalculadora.ts`), logrando una pantalla más limpia, modular y fácil de mantener.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la carpeta `src/hooks/` con el archivo `useCalculadora.ts`, además de la nueva pantalla `Practica11Screen.tsx` y los archivos de ruta correspondientes dentro de `src/app/` (`practica04.tsx` hasta `practica11.tsx`).
2. **Implementación:** Extraímos todos los estados y operaciones de cálculo hacia el hook personalizado `useCalculadora`, conectándolo en `Practica11Screen.tsx` para dejar únicamente la interfaz visual. Además, configuramos la navegación en `_layout.tsx` mediante `Stack` y transformamos `src/app/index.tsx` en un índice general con enlaces (`Link`) a cada práctica.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que la navegación desde el menú principal abre cada ejercicio correctamente y que la calculadora mantiene todas sus funciones intactas mediante el hook.


## 💻 3. Código Implementado

Para mantener el proyecto escalable y evitar duplicar archivos extensos, se ha estructurado la aplicación siguiendo el patrón de separación entre **rutas**, **pantallas**, **componentes** y **lógica de negocio (hooks)**:

### 📂 Estructura del Proyecto

```
src/
├── app/
│   ├── _layout.tsx             # Configuración de navegación Stack
│   ├── index.tsx               # Menú principal con enlaces (Link)
│   └── practica04..11.tsx      # Rutas dinámicas de cada ejercicio
├── components/
│   └── TeclaCalculadora.tsx    # Botón reutilizable de la calculadora
├── hooks/
│   └── useCalculadora.ts       # Lógica y estados de cálculo extraídos
└── screens/
    └── Practica11Screen.tsx    # Interfaz visual conectada al hook

```

### 🧩 Resumen de Archivos Clave

| Archivo | Rol en la Arquitectura | Responsabilidad Principal |
| :--- | :--- | :--- |
| **`useCalculadora.ts`** | Custom Hook | Gestiona los estados (`actual`, `anterior`, `operacion`) y las operaciones matemáticas sin mezclar lógica con la vista. |
| **`Practica11Screen.tsx`** | Vista / Pantalla | Renderiza el visor y el teclado de la calculadora consumiendo únicamente los datos y funciones que devuelve el hook. |
| **`TeclaCalculadora.tsx`** | Componente UI | Encapsula el diseño táctil (`TouchableOpacity`) y los estilos de cada botón numérico o de operación. |
| **`_layout.tsx` e `index.tsx`** | Navegación (Expo Router) | Configuran la pila de pantallas (`Stack`) y el índice interactivo para acceder a todas las prácticas anteriores. |


## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier11.png)

---

# Tarea 12:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a utilizar diálogos nativos de confirmación mediante **`Alert.alert()`** en React Native para interactuar con el usuario antes de ejecutar una acción.
---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica12Screen.tsx` protegida con `SafeAreaView` y su correspondiente ruta `practica12.tsx` dentro de `src/app/`, añadiendo el acceso en el índice principal (`index.tsx`) y en la pila de navegación (`_layout.tsx`).
2. **Implementación:** Definimos una lista de colores con su nombre y código hexadecimal, gestionamos el color activo mediante `useState` y programamos un botón táctil (`TouchableOpacity`) que elige un color aleatorio con `Math.random()` y lanza `Alert.alert()` con las opciones de cancelar o aceptar para actualizar el fondo.
3. **Pruebas:** Ejecución en el emulador de Android Studio verificando que al pulsar «Cancelar» se conserva el color de fondo anterior y al pulsar «Aceptar» se aplica el nuevo color propuesto.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la estructura del proyecto integrando la nueva pantalla dentro del sistema de rutas existente:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica12Screen.tsx`:** Pantalla principal con la lógica de selección aleatoria de colores, el diálogo de confirmación `Alert.alert()` y la tarjeta de interfaz dinámica.
* **`src/app/practica12.tsx`:** Archivo de ruta de Expo Router que exporta la pantalla hacia la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Actualización del menú principal y de la pila `Stack` para permitir el acceso directo a la Práctica 12.

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier12.png)
![](./img/dossier12b.png)

---

# Tarea 13:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es implementar una ventana modal multiplataforma mediante los componentes **`Modal`** y **`TextInput`** para solicitar texto al usuario tanto en Android como en iOS (evitando la dependencia de `Alert.prompt()`). Además, se valida mediante expresiones regulares y listas de nombres CSS que el color introducido sea válido antes de actualizar el estado del fondo de la pantalla.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica13Screen.tsx` protegida con `SafeAreaView` y su archivo de ruta `practica13.tsx` dentro de `src/app/`, registrando el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Programamos un diálogo emergente transparente (`Modal`) con un campo controlado `TextInput` y botones personalizados para cancelar o aceptar. Antes de aplicar el cambio, validamos con expresiones regulares y una lista de nombres CSS que el texto sea un color válido, mostrando una alerta si es incorrecto.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que al cancelar se conserva el fondo anterior, que los textos no válidos son rechazados y que al aceptar un nombre CSS o código hexadecimal válido se actualiza el fondo al instante.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la arquitectura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica13Screen.tsx`:** Pantalla principal que gestiona el estado de visibilidad del `Modal`, la captura de texto con `TextInput`, la validación de formatos de color (CSS y HEX) y la actualización del fondo.
* **`src/app/practica13.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.


## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier13a.png)
![](./img/dossier13b.png)
  
---

# Tarea 14:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a utilizar el componente booleano **`Switch`** en React Native para gestionar estados binarios mediante las propiedades `value` y `onValueChange`, personalizando además el color de su indicador con `thumbColor`.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica14Screen.tsx` protegida con `SafeAreaView` y su ruta `practica14.tsx` dentro de `src/app/`, añadiendo el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Definimos un estado booleano `activo` con `useState`, conectamos un componente `Switch` configurando su `thumbColor` dinámico (`orange` / `brown`) y aplicamos de forma condicional un borde rojo alrededor del contenedor principal (`activo && styles.bordeActivo`) junto con un indicador textual del estado.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que al activar el interruptor el indicador cambia a naranja y aparece el borde rojo en la pantalla, y al desactivarlo vuelve a marrón eliminando el borde.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica14Screen.tsx`:** Pantalla principal que gestiona el estado booleano, la configuración visual del `Switch` y la aplicación condicional del borde rojo.
* **`src/app/practica14.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier14a.png)
![](./img/dossier14b.png)

---

# Tarea 15:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es construir un formulario controlado en React Native combinando campos de texto (`TextInput`) e interruptores (`Switch`) gestionados desde un único objeto de estado con `useState` y TypeScript (`DatosPersona`). Además, se implementa una función genérica tipada (`cambiarCampo`) para actualizar propiedades individuales de forma segura, validando que el nombre no esté vacío y que la edad sea numérica antes de mostrar el resumen final.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica15Screen.tsx` protegida con `SafeAreaView` y su archivo de ruta `practica15.tsx` dentro de `src/app/`, añadiendo el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Definimos el tipo `DatosPersona` (`nombre`, `edad`, `casado` y `jubilado`), creamos la función genérica `cambiarCampo<K extends keyof DatosPersona>` para actualizar cada control, incorporamos los interruptores de estado civil y jubilación, y programamos la validación de campos antes de renderizar la tarjeta de resumen en pantalla.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando las alertas de validación ante nombres vacíos o edades no numéricas, y verificando que el resumen muestra correctamente los cuatro datos introducidos.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica15Screen.tsx`:** Pantalla principal que gestiona el estado del formulario, la función genérica de actualización de campos, la validación de datos y el resumen final.
* **`src/app/practica15.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.


---


## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier15.png)
![](./img/dossier15b.png)

---

# Tarea 16:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a renderizar colecciones de datos de forma eficiente en React Native mediante el componente **`FlatList`**, configurando sus propiedades fundamentales (`data`, `keyExtractor`, `renderItem` y `ListHeaderComponent`). Además, se aplica formato condicional según la posición de cada elemento (`index % 2`) para alternar los colores de fondo entre filas pares e impares sin necesidad de añadir separadores.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica16Screen.tsx` protegida con `SafeAreaView` y su archivo de ruta `practica16.tsx` dentro de `src/app/`, añadiendo el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Definimos el tipo `Producto` y una lista de artículos con `id`, `nombre`, `precio` y `stock`. Configuramos un `FlatList` con cabecera centrada de mayor tamaño («Lista Productos») y renderizamos cada fila alternando el color de fondo entre posiciones pares e impares mediante el índice.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando el desplazamiento fluido de la lista, la ausencia de separadores entre elementos y la correcta alternancia de colores en cada producto.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica16Screen.tsx`:** Pantalla principal que define el catálogo de productos y configura el componente `FlatList` con cabecera personalizada y estilos alternos por fila.
* **`src/app/practica16.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---


## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier16.png)

---

# Tarea 17:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es construir una lista dinámica de componentes interactivos mediante **`FlatList`** y estado compartido entre componente padre e hijo. Para ello, se desarrolla el componente reutilizable `CardPersona.tsx` con estado local para gestionar el nombre, la altura y el peso, calculando en tiempo real el Índice de Masa Corporal (IMC) con validación frente a divisiones entre cero y permitiendo añadir o eliminar tarjetas dinámicamente mediante funciones pasadas por propiedades (`Props`).

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del componente reutilizable `CardPersona.tsx` en `src/components/`, la pantalla contenedora `Practica17Screen.tsx` protegida con `SafeAreaView` y su ruta `practica17.tsx` dentro de `src/app/`, registrando el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Programamos en `CardPersona.tsx` los estados locales (`nombre`, `altura` y `peso`) junto con la función de cálculo del IMC validada para evitar divisiones entre cero, recibiendo la función `onEliminar` por propiedades. En `Practica17Screen.tsx` gestionamos un array de identificadores únicos (`ids`) para renderizar las tarjetas con claves estables y permitir añadir nuevas con el botón «+» o borrar las existentes.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que se pueden crear múltiples tarjetas independientes, calcular el IMC correctamente sin errores al dejar campos vacíos o en cero, y eliminar tarjetas concretas manteniendo el estado de las restantes.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la arquitectura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/components/CardPersona.tsx`:** Componente tarjeta con campos controlados, cálculo validado del IMC en tiempo real y botón de eliminación conectado al componente padre.
* **`src/screens/Practica17Screen.tsx`:** Pantalla contenedora que administra el listado de identificadores únicos, el botón «+» de creación y el renderizado dinámico con `FlatList`.
* **`src/app/practica17.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---


## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier17.png)

---

# Tarea 18:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es integrar familias de iconos vectoriales mediante **`@expo/vector-icons`** (`Ionicons`) en React Native y gestionar una colección dinámica de registros en estado con `useState` y `FlatList`. Para ello, se desarrolla un diario de emociones que analiza el texto introducido para asignar un icono visual según contenga expresiones como `:-)` o `:-(` y almacena cada entrada junto con la fecha y la hora exacta (incluidos los segundos).

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Creación:** Instalación del módulo `@expo/vector-icons` compatible con el SDK de Expo, creación de la pantalla `Practica18Screen.tsx` protegida con `SafeAreaView` y generación de su ruta `practica18.tsx` en `src/app/`, registrando el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Programamos un formulario con `TextInput` controlado y un botón táctil que captura la fecha y hora actual con segundos (`toLocaleTimeString`), detecta la emoción del mensaje para renderizar el icono adecuado (`happy-outline`, `sad-outline` o `remove-circle-outline`) y añade la nueva entrada al array de estado para mostrarla en un `FlatList`.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que al escribir mensajes con `:-)` o `:-(` se representan los iconos correspondientes junto a la hora exacta con segundos, conservando todas las entradas previas en pantalla.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica18Screen.tsx`:** Pantalla principal que gestiona el estado de las entradas del diario, la detección de emoticonos en el texto, la marca de tiempo con segundos y el renderizado con `Ionicons` y `FlatList`.
* **`src/app/practica18.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier18.png)

---


# Tarea 19:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es combinar iconos vectoriales interactivos de **`@expo/vector-icons`** (`Ionicons`) con un campo de texto controlado (`TextInput`) mediante `useState`. Para ello, se dispone una fila de botones con iconos sobre el área de escritura que, al ser pulsados, concatenan dinámicamente su secuencia textual correspondiente (`:-)`, `:-(`, `<3`, etc.) al final del mensaje actual utilizando actualizaciones funcionales de estado (`setTexto(actual => actual + secuencia)`).

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la pantalla `Practica19Screen.tsx` protegida con `SafeAreaView` y su archivo de ruta `practica19.tsx` dentro de `src/app/`, añadiendo el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Definimos un catálogo tipado con `keyof typeof Ionicons.glyphMap` para garantizar nombres de iconos válidos, renderizamos la barra superior de emoticonos con `TouchableOpacity` y conectamos cada pulsación a la actualización del estado `texto` vinculado a un `TextInput` multilínea, incluyendo además un botón para limpiar el campo.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que al escribir texto manualmente y pulsar distintos iconos se añaden las secuencias correspondientes al final del contenido sin perder lo escrito previamente.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica19Screen.tsx`:** Pantalla principal que gestiona la lista tipada de iconos de `Ionicons`, la inserción dinámica de secuencias de texto y el campo `TextInput` controlado.
* **`src/app/practica19.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier19.png)

---

# Tarea 20:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es implementar un navegador basado en pila (**`Stack Navigation`**) mediante Expo Router creando un subdirectorio de rutas aislado (`src/app/stack/p20/`). De este modo, se mantiene intacto el índice general de prácticas (`src/app/index.tsx`) mientras se permite apilar una pantalla secundaria (`detalle.tsx`) sobre una pantalla de inicio (`index.tsx`) con títulos de cabecera personalizados y regreso mediante `router.back()`.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la carpeta `src/app/stack/p20/` con su propio archivo de configuración `_layout.tsx` y las pantallas `index.tsx` (`HomeScreen`) y `detalle.tsx`, registrando después la ruta en el `_layout.tsx` raíz (`headerShown: false`) y añadiendo el acceso en el índice general.
2. **Implementación:** Configuramos un componente `Stack` en `src/app/stack/p20/_layout.tsx` definiendo los títulos de ambas pantallas. En `HomeScreen` añadimos un enlace `<Link href="/stack/p20/detalle">` para navegar hacia delante, y en `detalle.tsx` programamos un botón que ejecuta `router.back()` para desapilar la vista y volver al origen.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que al entrar desde el menú principal se muestra la cabecera con el título elegido, al pulsar «Ir a detalle» se apila la segunda pantalla y al volver se regresa correctamente a `HomeScreen`.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la estructura del proyecto creando un espacio de rutas independiente para la navegación Stack:

### 📂 Archivos Creados y Actualizados
* **`src/app/stack/p20/_layout.tsx`:** Configura el navegador `Stack` propio de la práctica y los títulos de cabecera de cada pantalla.
* **`src/app/stack/p20/index.tsx`:** Pantalla de inicio (`HomeScreen`) con el enlace de navegación hacia la vista de detalle y opción de retorno al índice.
* **`src/app/stack/p20/detalle.tsx`:** Segunda pantalla apilada que permite regresar al origen mediante `router.back()`.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `stack/p20` en la navegación raíz y adición del enlace en el índice general.

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier20a.png)
![](./img/dossier20b.png)


---

# Tarea 21:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es ampliar el patrón de navegación **`Stack`** mediante Expo Router creando un flujo de tres pantallas (`index.tsx`, `segunda.tsx` y `tercera.tsx`) dentro de un espacio de rutas independiente (`src/app/stack/p21/`). Además, se implementa el envío de parámetros entre pantallas utilizando **`router.push()`** junto con el objeto `params`, y su recuperación tipada en la vista de destino mediante **`useLocalSearchParams()`**.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del directorio `src/app/stack/p21/` con su propio archivo `_layout.tsx` y las pantallas `index.tsx`, `segunda.tsx` y `tercera.tsx`, manteniendo intacto el ejercicio anterior (`p20`) y registrando la nueva ruta en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Configuramos la pila de tres pantallas en `src/app/stack/p21/_layout.tsx` con sus títulos de cabecera. En la pantalla inicial añadimos un campo `TextInput` para personalizar el nombre de usuario y botones con `router.push()` para navegar a la segunda pantalla o directamente a la tercera enviando `userName`, mientras que en `tercera.tsx` recuperamos dicho parámetro con `useLocalSearchParams<{ userName?: string }>()` y mostramos el saludo correspondiente.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando la navegación hacia la segunda y tercera pantalla, la recepción correcta del nombre enviado en la cabecera y el texto, y el regreso ordenado mediante `router.back()` y el botón físico de atrás de Android.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto creando un nuevo subdirectorio aislado dentro de `src/app/stack/`:

### 📂 Archivos Creados y Actualizados
* **`src/app/stack/p21/_layout.tsx`:** Configura el navegador `Stack` de la práctica y los títulos de cabecera de las tres pantallas.
* **`src/app/stack/p21/index.tsx`:** Primera pantalla con campo de entrada para el nombre de usuario y navegación mediante `router.push()` hacia las vistas siguientes.
* **`src/app/stack/p21/segunda.tsx`:** Pantalla intermedia con navegación hacia la tercera vista y botón de retorno.
* **`src/app/stack/p21/tercera.tsx`:** Pantalla de destino que captura `userName` mediante `useLocalSearchParams()` y lo renderiza en pantalla.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `stack/p21` en la navegación raíz y adición del enlace en el índice general.


## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier21a.png)
![](./img/dossier21b.png)
![](./img/dossier21c.png)


---

# Tarea 22:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es aprender a personalizar la apariencia y el comportamiento de la barra de navegación superior (**`Stack`**) mediante `screenOptions` y `options` en Expo Router. Para ello, se configura un color de fondo personalizado, se alinea el título en el centro en color blanco utilizando el nombre propio y se oculta el botón visual de retroceso (`headerBackVisible: false`) para comprobar que los gestos de navegación del sistema Android siguen funcionando.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del subdirectorio `src/app/stack/p22/` con su propio archivo `_layout.tsx` y las dos pantallas (`index.tsx` y `segunda.tsx`), registrando la nueva ruta en el `_layout.tsx` raíz (`headerShown: false`) y añadiendo el acceso en el índice general (`index.tsx`).
2. **Implementación:** Configuramos `screenOptions` en `src/app/stack/p22/_layout.tsx` aplicando `headerStyle: { backgroundColor: '#216c76' }`, `headerTintColor: '#fff'`, `headerTitleAlign: 'center'` y `headerBackVisible: false`, definiendo el nombre propio como título de la pantalla inicial y conectando ambas vistas mediante `router.push()` y `router.back()`.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando la correcta visualización de la cabecera centrada en blanco sobre fondo azul petróleo, la ausencia de la flecha visual de retroceso y la posibilidad de regresar a la pantalla anterior mediante el gesto lateral de Android.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la estructura del proyecto creando un espacio de rutas independiente para personalizar la cabecera del Stack:

### 📂 Archivos Creados y Actualizados
* **`src/app/stack/p22/_layout.tsx`:** Configura las opciones globales de estilo de la cabecera, la alineación centrada, el color del texto y la ocultación del botón visual de retroceso.
* **`src/app/stack/p22/index.tsx`:** Pantalla inicial con título personalizado y controles para navegar hacia la segunda vista o regresar al índice.
* **`src/app/stack/p22/segunda.tsx`:** Segunda pantalla apilada que permite comprobar el retorno mediante gestos del sistema o con `router.back()`.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `stack/p22` en la navegación raíz y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier22a.png)
![](./img/dossier22b.png)

---

# Tarea 23:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es implementar un menú lateral desplegable (**`Drawer Navigation`**) utilizando el componente `Drawer` integrado en **Expo Router** (`expo-router/drawer`) junto con las bibliotecas compatibles de animaciones y gestos (`react-native-reanimated`, `react-native-worklets` y `react-native-gesture-handler`). De este modo, se permite navegar entre distintas secciones («Inicio» y «Acerca de») deslizando desde el borde izquierdo o pulsando el botón superior, manteniendo aislado el ejercicio dentro de `src/app/drawer/p23/`.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Creación:** Instalación de las dependencias de gestos y animaciones compatibles con el SDK de Expo, creación del directorio `src/app/drawer/p23/` con su archivo `_layout.tsx` y las pantallas `index.tsx` y `about.tsx`, registrando la ruta en `_layout.tsx` raíz (`headerShown: false`) y en el índice general (`index.tsx`).
2. **Implementación:** Configuramos el contenedor `<Drawer>` en `src/app/drawer/p23/_layout.tsx` definiendo los títulos y etiquetas laterales (`drawerLabel`) de cada vista. En `index.tsx` añadimos controles con `router.push()` y `router.replace()` para navegar a «Acerca de» o regresar al menú principal de prácticas, mientras que `about.tsx` muestra la segunda sección del menú lateral.
3. **Pruebas:** Ejecución en el emulador de Android Studio comprobando que el menú lateral se despliega correctamente mediante gesto táctil y desde el icono superior, permitiendo alternar entre las dos pantallas y volver al índice general.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la estructura del proyecto creando un espacio de rutas independiente para la navegación Drawer:

### 📂 Archivos Creados y Actualizados
* **`src/app/drawer/p23/_layout.tsx`:** Configura el navegador lateral `Drawer` y define las opciones visuales (`title` y `drawerLabel`) de cada pantalla.
* **`src/app/drawer/p23/index.tsx`:** Pantalla inicial del menú lateral con controles para navegar a la segunda vista o regresar al índice general.
* **`src/app/drawer/p23/about.tsx`:** Segunda pantalla accesible desde el panel lateral desplegable.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `drawer/p23` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier23a.png)
![](./img/dossier23b.png)

---

# Tarea 24:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es combinar dos patrones de navegación en Expo Router: un menú lateral desplegable (**`Drawer Navigation`**) y una navegación por pila (**`Stack Navigation`**). Para ello, se configura un `Drawer` principal que permite alternar entre un flujo anidado de gestión de tareas (reutilizando `TareasContext` y sus vistas de listado y formulario de la práctica 23) y una pantalla personal (`AboutScreen`) con los datos del alumno.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Creación:** Instalación de `@react-navigation/drawer` junto con las dependencias de gestos y animaciones compatibles con el SDK de Expo. Creación del directorio `src/app/drawer/p24/` con su archivo `_layout.tsx`, la vista `about.tsx` y la subcarpeta anidada `tareas/` (`_layout.tsx`, `index.tsx` y `formulario.tsx`), registrando la ruta en la navegación raíz y en el índice general.
2. **Implementación:** Envolvimos el componente `<Drawer>` en `src/app/drawer/p24/_layout.tsx` con `TareasProvider` para compartir el estado de las tareas. Configuramos un navegador `Stack` dentro de `tareas/_layout.tsx` incorporando un botón en la cabecera (`headerLeft`) para desplegar el menú lateral junto al deslizamiento táctil, y desarrollamos `about.tsx` con la tarjeta de información personal del alumno.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando que el menú lateral despliega correctamente ambas opciones, que las tareas creadas o modificadas dentro del Stack anidado conservan su estado y que la pantalla «Acerca de» muestra los datos personales.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la estructura del proyecto combinando rutas de menú lateral y navegación en pila de forma aislada:

### 📂 Archivos Creados y Actualizados
* **`src/app/drawer/p24/_layout.tsx`:** Configura el navegador `Drawer` principal, envuelve las rutas con `TareasProvider` y define las opciones del menú lateral.
* **`src/app/drawer/p24/tareas/_layout.tsx`:** Define el navegador `Stack` interno para el listado y detalle de tareas con acceso directo al menú lateral.
* **`src/app/drawer/p24/tareas/index.tsx` y `formulario.tsx`:** Pantallas reutilizadas de listado y creación/edición conectadas al contexto global de tareas.
* **`src/app/drawer/p24/about.tsx`:** Pantalla informativa con los datos personales y académicos del alumno.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `drawer/p24` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier24.png)

---

# Tarea 25:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es personalizar la apariencia, dimensiones y estructura interna del menú lateral (**`Drawer Navigation`**) mediante las propiedades `screenOptions` y `drawerContent`, conservando intacta la práctica anterior. Además, se analiza el comportamiento del menú al cambiar la orientación de la pantalla entre vertical y horizontal y el efecto de sustituir el contenido predeterminado del panel lateral por enlaces propios.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de un directorio independiente `src/app/drawer/p25/` con su propio archivo `_layout.tsx`, la vista `about.tsx` y la subcarpeta `tareas/` (`_layout.tsx`, `index.tsx` y `formulario.tsx`), registrando la nueva ruta en `_layout.tsx` raíz y en el índice general (`index.tsx`).
2. **Implementación:** Configuramos `screenOptions` en `src/app/drawer/p25/_layout.tsx` estableciendo `drawerStyle: { width: 200, backgroundColor: '#e0f2f1' }` y tonos verdes (`#0b776a`). Asimismo, implementamos un componente personalizado `MenuLateralPersonalizado` mediante `drawerContent` con una cabecera de perfil del alumno y botones interactivos conectados a `props.navigation.navigate(...)` para alternar entre vistas y regresar al índice general.
3. **Pruebas:** Ejecución en dispositivo móvil/emulador girando la pantalla entre orientación vertical y horizontal, verificando el ajuste de la anchura de 200 píxeles, el resaltado de la ruta activa y el funcionamiento de los enlaces personalizados.

### 📝 Observaciones Técnicas
* **Comportamiento al girar la pantalla:** En dispositivos móviles el `Drawer` utiliza por defecto el modo superpuesto (`front`), por lo que al cambiar entre orientación vertical y horizontal el panel mantiene su anchura de `200` y permanece oculto hasta que el usuario lo despliega mediante gesto lateral o pulsando el icono de menú.
* **Comportamiento con `drawerContent`:** Al definir `drawerContent`, se reemplaza por completo la lista predeterminada del menú lateral. Por ello, los enlaces automáticos a las pantallas desaparecen y es necesario construir manualmente los accesos utilizando `props.navigation.navigate('nombreRuta')` y `props.state` para identificar la opción activa.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto creando un nuevo espacio de rutas aislado dentro de `src/app/drawer/`:

### 📂 Archivos Creados y Actualizados
* **`src/app/drawer/p25/_layout.tsx`:** Configura el `Drawer` con anchura `200`, colores personalizados y el menú lateral propio (`MenuLateralPersonalizado`) mediante `drawerContent`.
* **`src/app/drawer/p25/tareas/_layout.tsx`:** Configura el navegador `Stack` interno para el listado y detalle de tareas con el botón de apertura del menú lateral.
* **`src/app/drawer/p25/tareas/index.tsx` y `formulario.tsx`:** Vistas adaptadas de gestión de tareas conectadas a `TareasContext`.
* **`src/app/drawer/p25/about.tsx`:** Pantalla personal del alumno adaptada al esquema de colores de la práctica.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `drawer/p25` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier25.png)

---

# Tarea 26:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es desarrollar una aplicación de gestión de mascotas combinando navegación lateral (**`Drawer Navigation`**), navegación por pila (**`Stack Navigation`**) y **rutas dinámicas mediante identificadores** (`[id].tsx`) en Expo Router. De este modo, se evita crear un archivo por cada elemento y se reutilizan componentes modulares (`MascotaCard` y `MascotaDetalle`) para mostrar tanto el listado general como la ficha individual de cada mascota seleccionada.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del archivo de datos tipado `src/data/mascotas.ts`, los componentes reutilizables `MascotaCard.tsx` y `MascotaDetalle.tsx` en `src/components/`, y el directorio aislado `src/app/drawer/p26/` con su menú lateral (`_layout.tsx`), la pantalla `info.tsx` y la subcarpeta anidada `mascotas/` (`_layout.tsx`, `index.tsx` y `[id].tsx`), registrando la ruta en la navegación raíz y en el índice general.
2. **Implementación:** Configuramos un `Drawer` personalizado en `src/app/drawer/p26/_layout.tsx` con acceso al listado de mascotas y a la sección informativa. Dentro de `mascotas/index.tsx` renderizamos el catálogo mediante `FlatList` y `MascotaCard`, navegando al pulsar cada tarjeta hacia `/drawer/p26/mascotas/[id]` pasando su identificador, mientras que `[id].tsx` recupera dicho parámetro con `useLocalSearchParams()` y muestra la ficha completa mediante `MascotaDetalle`.
3. **Pruebas:** Ejecución en el emulador/dispositivo comprobando el despliegue del menú lateral, la visualización fluida de la lista de mascotas y la carga dinámica de los datos correspondientes al pulsar sobre distintos elementos.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto combinando componentes reutilizables, menú lateral y rutas dinámicas parametrizadas:

### 📂 Archivos Creados y Actualizados
* **`src/data/mascotas.ts`:** Define la estructura tipada `Mascota` y el catálogo inicial de animales con sus atributos.
* **`src/components/MascotaCard.tsx` y `MascotaDetalle.tsx`:** Componentes reutilizables encargados de representar cada tarjeta en el listado y la ficha detallada de la mascota.
* **`src/app/drawer/p26/_layout.tsx` e `info.tsx`:** Configuran el menú lateral `Drawer` de la aplicación y la pantalla secundaria de información.
* **`src/app/drawer/p26/mascotas/_layout.tsx`, `index.tsx` y `[id].tsx`:** Gestionan el `Stack` interno, el listado con `FlatList` y la vista dinámica según el identificador recibido.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `drawer/p26` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier26a.png)
![](./img/dossier26b.png)
![](./img/dossier26c.png)

---

# Tarea 27:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es combinar la barra de navegación inferior por pestañas (**`Tab Navigation`**) con una navegación por pila (**`Stack Navigation`**) anidada en Expo Router. De este modo, se permite alternar entre distintas secciones principales («Sección» y «Perfil») mediante iconos vectoriales (`tabBarIcon`) mientras una de las pestañas mantiene su propio historial de navegación hacia una pantalla de detalle sin alterar el estado del resto de pestañas.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del directorio aislado `src/app/tabs/p27/` con su navegador de pestañas (`_layout.tsx`), la pantalla `perfil.tsx` y la subcarpeta anidada `seccion/` (`_layout.tsx`, `index.tsx` y `detalle.tsx`), registrando la nueva ruta en la navegación raíz y en el índice general.
2. **Implementación:** Configuramos el componente `<Tabs>` en `src/app/tabs/p27/_layout.tsx` incorporando iconos de `Ionicons` mediante `tabBarIcon` y ocultando la cabecera superior en la pestaña `seccion` (`headerShown: false`) para dar protagonismo al `Stack` interno (`seccion/_layout.tsx`). Dentro de la sección conectamos la pantalla principal con la vista `detalle.tsx` mediante `router.push()` y `router.back()`.
3. **Pruebas:** Ejecución en el emulador/dispositivo comprobando que al entrar en la pantalla de detalle dentro de la primera pestaña y cambiar después a «Perfil», cada pestaña conserva su propio estado de navegación de forma independiente.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto organizando layouts anidados de pestañas y pila dentro de `src/app/tabs/`:

### 📂 Archivos Creados y Actualizados
* **`src/app/tabs/p27/_layout.tsx`:** Configura el navegador inferior `Tabs` con colores personalizados e iconos vectoriales para cada pestaña.
* **`src/app/tabs/p27/seccion/_layout.tsx`:** Define el navegador `Stack` interno de la primera pestaña.
* **`src/app/tabs/p27/seccion/index.tsx` y `detalle.tsx`:** Pantallas principal y de detalle de la primera sección conectadas mediante `router.push()` y `router.back()`.
* **`src/app/tabs/p27/perfil.tsx`:** Segunda pestaña independiente con la tarjeta de perfil del usuario y acceso de retorno al índice.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `tabs/p27` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier27a.png)
![](./img/dossier27b.png)
![](./img/dossier27c.png)

---

# Tarea 28:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es consumir servicios web externos (APIs REST) en React Native mediante la API nativa **`fetch`** con `async/await` y el tratamiento de respuestas JSON (`response.ok`). Para ello, se desarrolla una aplicación Pokédex conectada a **PokeAPI** que muestra un listado de Pokémon con su imagen y nombre mediante `FlatList`, permite filtrar resultados y abre una pantalla de detalle dinámica gestionando los estados de carga, ausencia de resultados y error de conexión.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación de la capa de acceso a datos `src/api/pokemon.ts`, el componente reutilizable `src/components/PokemonCard.tsx` y el directorio aislado `src/app/stack/p28/` con su navegador `_layout.tsx`, la pantalla de listado `index.tsx` y la ruta dinámica `[id].tsx`, registrando el acceso en la navegación raíz y en el índice general.
2. **Implementación:** Programamos en `pokemon.ts` las funciones asíncronas `obtenerListaPokemon` y `obtenerDetallePokemon` validando el estado de la respuesta HTTP. En `index.tsx` implementamos un buscador y renderizamos la lista con `FlatList` y `PokemonCard`, mostrando indicadores de carga (`ActivityIndicator`), mensajes de ausencia de resultados (`ListEmptyComponent`) y botón de reintento ante fallos de red. Al pulsar un Pokémon se navega a `[id].tsx`, donde se recuperan y muestran sus tipos, medidas, habilidades y estadísticas base.
3. **Pruebas:** Ejecución en dispositivo móvil/emulador verificando la carga de imágenes desde PokeAPI, el filtrado de búsqueda (incluyendo búsquedas sin coincidencias), la visualización de la ficha de detalle y la gestión de errores al desconectar la red.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la arquitectura del proyecto separando la lógica de red, los componentes visuales y las rutas dinámicas:

### 📂 Archivos Creados y Actualizados
* **`src/api/pokemon.ts`:** Contiene los tipos TypeScript (`PokemonResumen` y `PokemonDetalle`) y las peticiones HTTP con `fetch` hacia PokeAPI.
* **`src/components/PokemonCard.tsx`:** Componente reutilizable que muestra el identificador, la imagen oficial y el nombre de cada Pokémon en el listado.
* **`src/app/stack/p28/_layout.tsx`:** Configura el navegador `Stack` de la Pokédex con sus cabeceras personalizadas.
* **`src/app/stack/p28/index.tsx`:** Pantalla principal con buscador en tiempo real, `FlatList` y gestión de estados de carga, error y lista vacía.
* **`src/app/stack/p28/[id].tsx`:** Pantalla de detalle dinámica que consulta los datos completos del Pokémon seleccionado a partir de su identificador.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `stack/p28` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier28a.png)
![](./img/dossier28b.png)
![](./img/dossier28c.png)

---

# Tarea 29:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es gestionar permisos en tiempo de ejecución y acceder al sensor de geolocalización del dispositivo en React Native mediante el módulo **`expo-location`**. Para ello, se desarrolla una pantalla con controles separados para solicitar autorización de ubicación en primer plano (`requestForegroundPermissionsAsync`) y obtener las coordenadas actuales (`getCurrentPositionAsync`), mostrando en pantalla la latitud y longitud o informando claramente si el usuario rechaza el permiso o si ocurre un error al consultar el GPS.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Creación:** Instalación del paquete `expo-location` compatible con el SDK de Expo, creación de la pantalla `Practica29Screen.tsx` protegida con `SafeAreaView` y generación de su ruta `practica29.tsx` dentro de `src/app/`, registrando el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Programamos la función `solicitarPermiso` mediante `Location.requestForegroundPermissionsAsync()` para actualizar el estado visual del permiso (`Concedido` o `Rechazado`), y `obtenerUbicacion` utilizando `Location.getCurrentPositionAsync()` dentro de un bloque `try/catch` para capturar y mostrar `coords.latitude` y `coords.longitude`, además de gestionar los mensajes de error cuando falta autorización o el GPS no responde.
3. **Pruebas:** Ejecución en dispositivo móvil físico mediante Expo Go verificando los tres escenarios posibles: solicitud y aceptación del permiso, obtención de coordenadas reales del dispositivo y visualización de alertas ante permiso denegado o ubicación desactivada.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica29Screen.tsx`:** Pantalla principal que gestiona el estado del permiso de ubicación, la consulta asíncrona de coordenadas GPS, el indicador de carga y los mensajes de error.
* **`src/app/practica29.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier29.png)

---

# Tarea 30:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es implementar almacenamiento persistente local mediante **`@react-native-async-storage/async-storage`** ampliando la gestión de permisos y geolocalización de la práctica anterior (`expo-location`). Para ello, se registra un historial acumulativo de posiciones (`latitud`, `longitud` y `timestamp`) serializado en formato JSON sin sobrescribir las lecturas previas, permitiendo consultar todas las ubicaciones guardadas incluso después de cerrar y volver a abrir la aplicación.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Creación:** Instalación del paquete `@react-native-async-storage/async-storage` compatible con el SDK de Expo, creación de la pantalla `Practica30Screen.tsx` protegida con `SafeAreaView` y generación de su ruta `practica30.tsx` dentro de `src/app/`, registrando el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Programamos la función `obtenerYGuardarUbicacion` para solicitar el permiso en primer plano, obtener las coordenadas actuales del GPS, recuperar el array previo desde `AsyncStorage` con `getItem` y `JSON.parse`, añadir el nuevo registro con marca de tiempo y persistir la lista actualizada con `setItem` y `JSON.stringify`, mostrando además un mensaje de confirmación en pantalla. Asimismo, implementamos el botón «Historial» para leer y renderizar todos los registros almacenados mediante `FlatList`.
3. **Pruebas:** Ejecución en dispositivo móvil físico mediante Expo Go guardando varias ubicaciones consecutivas, cerrando completamente la aplicación y comprobando al volver a abrirla que el historial conserva todas las posiciones registradas previamente.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica30Screen.tsx`:** Pantalla principal que gestiona la solicitud de permisos, la obtención de coordenadas GPS, la lectura y escritura acumulativa en `AsyncStorage` y el renderizado del historial con `FlatList`.
* **`src/app/practica30.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier30.png)

---

# Tarea 31:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es integrar contenido web dentro de una aplicación nativa mediante **`react-native-webview`** y procesar fuentes de sindicación **RSS (XML)** utilizando una biblioteca compatible con Expo (**`fast-xml-parser`**). Para ello, se desarrolla una pantalla con selector de modo que permite cargar directamente una página web (`https://reactnative.dev`) o consultar un listado dinámico de noticias obtenidas de un feed RSS público, abriendo cada artículo seleccionado en un `WebView` integrado.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Creación:** Instalación de `react-native-webview` y `fast-xml-parser`, creación de la pantalla `Practica31Screen.tsx` protegida con `SafeAreaView` y generación de su ruta `practica31.tsx` dentro de `src/app/`, registrando el acceso correspondiente en `_layout.tsx` y en el índice general (`index.tsx`).
2. **Implementación:** Programamos la descarga asíncrona del documento XML mediante `fetch` utilizando el feed público de **DEV Community RSS** (`https://dev.to`). Transformamos el XML en objetos JavaScript con `XMLParser` (`processEntities: false` para evitar fallos con entidades HTML), renderizamos títulos, enlaces y fechas con `FlatList` y configuramos un visor `WebView` tanto para la vista web directa como para abrir el enlace de cada noticia pulsada.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando el cambio entre la pestaña de noticias RSS y la web oficial de React Native, la correcta extracción de artículos del feed XML y la navegación dentro del visor web interno.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado el proyecto siguiendo la estructura modular establecida:

### 📂 Archivos Creados y Actualizados
* **`src/screens/Practica31Screen.tsx`:** Pantalla principal que gestiona el selector de vista (`Noticias RSS` / `Web React Native`), la descarga y parseo del XML con `fast-xml-parser`, el listado con `FlatList` y la apertura de enlaces mediante `WebView`.
* **`src/app/practica31.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier31a.png)

---

# Tarea 32:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es integrar una base de datos relacional local en React Native utilizando **`expo-sqlite`** y sentencias **SQL** parametrizadas. Para ello, se separa la lógica de persistencia en un módulo independiente (`src/db/personasDb.ts`) que crea la tabla `personas` mediante `CREATE TABLE IF NOT EXISTS` y almacena nuevos registros de forma segura con `runAsync`, devolviendo el identificador generado (`lastInsertRowId`) sin duplicar tablas al reabrir la pantalla.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Instalación y Configuración:** Instalación del paquete `expo-sqlite`, creación del directorio `src/db/` y configuración de `metro.config.js` añadiendo la extensión `.wasm` a `assetExts` para garantizar la compatibilidad tanto en dispositivos móviles como en entorno web.
2. **Implementación:** Desarrollamos `src/db/personasDb.ts` con la función `obtenerDbPersonas` (que abre `dossier.db`, activa claves externas y asegura la existencia de la tabla `personas`) e `insertarPersona` (que ejecuta `INSERT INTO personas (nombre) VALUES (?)` mediante `runAsync`). En `Practica32Screen.tsx` creamos el formulario controlado que valida el texto introducido, guarda el registro y muestra en pantalla el identificador asignado.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando el alta consecutiva de varias personas, la asignación de identificadores autoincrementales y la ausencia de errores o duplicación de tablas al salir y volver a entrar en la vista.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la arquitectura del proyecto incorporando una capa de persistencia local con SQLite:

### 📂 Archivos Creados y Actualizados
* **`src/db/personasDb.ts`:** Módulo de acceso a datos que inicializa la base de datos `dossier.db`, crea la tabla `personas` y expone las operaciones SQL parametrizadas.
* **`src/screens/Practica32Screen.tsx`:** Pantalla principal con formulario de alta, validación de campos y confirmación visual del identificador insertado.
* **`src/app/practica32.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`metro.config.js`:** Configuración de Metro Bundler para soportar archivos WebAssembly (`.wasm`) requeridos por `expo-sqlite`.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier32.png)

---

# Tarea 33:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es ampliar la persistencia local con **`expo-sqlite`** para recuperar y visualizar todos los registros almacenados en la tabla `personas`. Para ello, se utiliza la consulta tipada **`getAllAsync<Persona>`**, se renderizan los datos mediante **`FlatList`** empleando el identificador como `keyExtractor` y se implementa una función de actualización automática tras insertar nuevos registros.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Reutilización del módulo de base de datos `src/db/personasDb.ts` (función `listarPersonas`), creación de la pantalla `Practica33Screen.tsx` protegida con `SafeAreaView` y generación de su ruta `practica33.tsx` dentro de `src/app/`, manteniendo accesibles tanto la Práctica 32 como la 33 desde el índice general.
2. **Implementación:** Programamos la función asíncrona `cargarListado` en `Practica33Screen.tsx` para consultar los registros mediante `getAllAsync` al iniciar la pantalla y tras cada nueva alta, mostrando un indicador de carga (`ActivityIndicator`) durante la lectura y renderizando cada registro con su identificador y nombre en una `FlatList` con botón de refresco manual.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando que se recuperan tanto las personas dadas de alta previamente en la Práctica 32 como las nuevas añadidas directamente en esta pantalla, conservando los datos tras cerrar la aplicación.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la interfaz reutilizando la capa de acceso a datos creada anteriormente:

### 📂 Archivos Creados y Actualizados
* **`src/db/personasDb.ts`:** Módulo compartido de persistencia SQLite que expone `listarPersonas` (`getAllAsync`) e `insertarPersona` (`runAsync`).
* **`src/screens/Practica33Screen.tsx`:** Pantalla principal que combina el alta rápida de registros con el listado reactivo en `FlatList` y la actualización automática de estado.
* **`src/app/practica33.tsx`:** Ruta de Expo Router que expone la pantalla en la navegación.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la nueva ruta en la pila `Stack` y adición del enlace en el menú principal.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier33.png)

---

# Tareas 34, 35 y 36:

## 🎯 1. Objetivo de las tareas
El objetivo de este bloque de actividades es construir una aplicación completa de gestión de tienda alimentaria combinando navegación por pestañas (**`Tab Navigation`**) con persistencia relacional local en **`expo-sqlite`**. Para ello, se implementan consultas **`SELECT` parametrizadas** con múltiples filtros dinámicos (subcadena de nombre, rango de precios y ordenación alfabética mediante `Switch`), se crea la entidad **`categorias`** (relación `1:N` mediante clave externa `categoria_id` y migración segura `ALTER TABLE`) y se permite asignar categorías a los productos visualizando la relación mediante **`LEFT JOIN`**.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del módulo de persistencia `src/db/tiendaDb.ts` (tablas `categorias` y `productos` con `PRAGMA foreign_keys = ON`) y del directorio de pestañas `src/app/tabs/p34/` con su navegador `_layout.tsx` y las tres pantallas: `index.tsx` (alta de productos con selector de categoría), `categorias.tsx` (registro y listado de categorías) y `consulta.tsx` (catálogo filtrado con `LEFT JOIN`), registrando el acceso en la navegación raíz y en el índice general.
2. **Implementación:** Programamos en `tiendaDb.ts` la migración controlada mediante `PRAGMA table_info(productos)` para añadir `categoria_id` sin perder datos previos, así como las consultas parametrizadas con `LIKE`, `>=`, `<=` y `ORDER BY` controlado por un `Switch`. En `index.tsx` cargamos las categorías existentes mediante `useFocusEffect` para seleccionarlas mediante etiquetas interactivas al guardar un alimento, mientras que `consulta.tsx` muestra el nombre de la categoría asociada junto a cada artículo.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando el alta de categorías únicas, la asignación de categorías al registrar nuevos productos alimentarios, la persistencia de los registros previos tras la migración y el filtrado combinado en el catálogo.

---

## 💻 3. Código Implementado

Para estas tres prácticas se ha unificado la arquitectura de la tienda separando la capa de base de datos relacional de las tres pestañas funcionales:

### 📂 Archivos Creados y Actualizados
* **`src/db/tiendaDb.ts`:** Módulo de base de datos SQLite que gestiona las tablas `categorias` y `productos`, la migración `ALTER TABLE` y las consultas `SELECT` parametrizadas con `LEFT JOIN`.
* **`src/app/tabs/p34/_layout.tsx`:** Configura el navegador inferior `Tabs` integrando las tres pestañas («Producto», «Categorías» y «Consultar»).
* **`src/app/tabs/p34/index.tsx`:** Formulario de alta de alimentos con validación numérica, interruptor `Switch` para artículos descontinuados y selector dinámico de categorías.
* **`src/app/tabs/p34/categorias.tsx`:** Pestaña dedicada a registrar nuevas categorías con restricción `UNIQUE` y listarlas mediante `FlatList`.
* **`src/app/tabs/p34/consulta.tsx`:** Catálogo interactivo con filtros de búsqueda por nombre, precio mínimo/máximo, ordenación alfabética y visualización de la categoría asignada.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `tabs/p34` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier34c.png)
![](./img/dossier34d.png)
![](./img/dossier34e.png)

---

# Tarea 37:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es ampliar la aplicación de tienda en **`expo-sqlite`** para consultar y representar las categorías junto con todos sus productos asociados (`1:N`) mediante una consulta relacional **`JOIN`**. Para ello, se incorpora una nueva pestaña («Por Categoría») que presenta el listado de categorías mediante **`FlatList`** y muestra debajo de cada una sus artículos vinculados, incluyendo su serialización con **`JSON.stringify()`** para verificar la integridad de los datos sin alterar los formularios previos.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Ampliación del módulo de persistencia `src/db/tiendaDb.ts` (añadiendo el tipo `CategoriaConProductos` y la función `listarCategoriasConProductos`), creación de la nueva vista `src/app/tabs/p34/resumen.tsx` y registro de la cuarta pestaña en `src/app/tabs/p34/_layout.tsx` conservando intactas las pantallas anteriores.
2. **Implementación:** Programamos en `tiendaDb.ts` la consulta SQL con `INNER JOIN` entre `productos` y `categorias` ordenada alfabéticamente (`ORDER BY c.nombre, p.nombre`), agrupando los artículos bajo cada categoría. En `resumen.tsx` utilizamos `useFocusEffect` y `FlatList` para mostrar cada categoría con su contador de productos, el desglose visual de sus artículos y el bloque técnico con `JSON.stringify(item.productos)`.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando que al navegar a la pestaña «Por Categoría» aparecen todas las categorías registradas junto a los productos asignados en las prácticas anteriores y su correspondiente representación JSON.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la estructura modular de la tienda manteniendo intactos los formularios existentes:

### 📂 Archivos Creados y Actualizados
* **`src/db/tiendaDb.ts`:** Incorpora la función `listarCategoriasConProductos()` que ejecuta el `JOIN` entre `productos` y `categorias` y estructura la relación en TypeScript.
* **`src/app/tabs/p34/resumen.tsx`:** Nueva pestaña que renderiza mediante `FlatList` cada categoría junto con sus productos relacionados y su salida en `JSON.stringify()`.
* **`src/app/tabs/p34/_layout.tsx`:** Añade la cuarta pestaña («Por Categoría») al navegador inferior `Tabs` sin modificar las rutas previas.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier37.png)

---

# Tarea 38:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es modelar e implementar una relación muchos a muchos (**`N:M`**) en **`expo-sqlite`** mediante una tabla intermedia con clave primaria compuesta y claves externas (`FOREIGN KEY`). Para ello, se desarrolla una aplicación de gestión catastral con navegación por pestañas (**`Tab Navigation`**) que permite registrar personas propietarias, dar de alta viviendas por referencia catastral, vincular ambas entidades evitando duplicados y consultar el listado completo de propietarios junto con sus propiedades asociadas mediante **`JOIN`** y **`FlatList`**.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Creación del módulo de persistencia `src/db/catastroDb.ts` (tablas `propietarios`, `casas` y tabla intermedia `propietarios_casas` con `PRIMARY KEY (propietario_id, casa_ref)` y `PRAGMA foreign_keys = ON`) y del directorio aislado `src/app/tabs/p38/` con su navegador `_layout.tsx` y las cuatro pestañas (`index.tsx`, `casas.tsx`, `asociar.tsx` y `resumen.tsx`), registrando el acceso en la navegación raíz y en el índice general.
2. **Implementación:** Programamos en `catastroDb.ts` las funciones de inserción, validación previa de integridad referencial en `asociarPropietarioCasa` y la consulta relacional `obtenerCasasDePropietario(id)` mediante `INNER JOIN`. En `asociar.tsx` construimos selectores interactivos cargados con `useFocusEffect` para vincular propietarios y casas controlando errores de asociaciones duplicadas, mientras que `resumen.tsx` renderiza mediante `FlatList` cada propietario con sus inmuebles asociados y su salida en `JSON.stringify()`.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando el alta de varias personas propietarias y casas, la creación de asociaciones múltiples (un propietario con varias casas y una casa compartida por varios propietarios), el bloqueo de relaciones duplicadas y la visualización correcta en la pestaña de listado.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la arquitectura del proyecto separando la lógica relacional `N:M` en SQLite de las cuatro pestañas funcionales:

### 📂 Archivos Creados y Actualizados
* **`src/db/catastroDb.ts`:** Módulo de base de datos SQLite que define las tablas `propietarios`, `casas` y `propietarios_casas`, valida las claves externas y expone la consulta `obtenerCasasDePropietario` mediante `JOIN`.
* **`src/app/tabs/p38/_layout.tsx`:** Configura el navegador inferior `Tabs` integrando las cuatro pestañas («Propietarios», «Casas», «Asociar» y «Listado»).
* **`src/app/tabs/p38/index.tsx` y `casas.tsx`:** Pantallas de registro y consulta individual de personas propietarias e inmuebles por referencia catastral.
* **`src/app/tabs/p38/asociar.tsx`:** Vista con selectores dinámicos para establecer relaciones `N:M` entre propietarios y casas existentes.
* **`src/app/tabs/p38/resumen.tsx`:** Listado relacional mediante `FlatList` que muestra cada propietario junto a sus viviendas vinculadas y su representación en `JSON.stringify()`.
* **`src/app/_layout.tsx` e `index.tsx`:** Registro de la carpeta `tabs/p38` en la navegación raíz y adición del enlace en el índice general.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier38a.png)
![](./img/dossier38b.png)
![](./img/dossier38c.png)
![](./img/dossier38d.png)

---

# Tarea 39:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es ampliar la gestión de relaciones muchos a muchos (**`N:M`**) en **`expo-sqlite`** para permitir la eliminación selectiva de vínculos en la tabla intermedia **`propietarios_casas`** sin afectar a los registros almacenados en las tablas principales (`propietarios` y `casas`). Para ello, se incorpora una quinta pestaña («Desvincular») con campos para introducir el identificador del propietario y la referencia catastral del inmueble, ejecutando una sentencia **`DELETE` parametrizada** y comprobando que el resto de asociaciones permanecen intactas.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Ampliación del módulo de persistencia `src/db/catastroDb.ts` (añadiendo `listarAsociaciones` y `eliminarAsociacionPropietarioCasa`), creación de la nueva pestaña `src/app/tabs/p38/desvincular.tsx` y registro de la quinta pestaña en `src/app/tabs/p38/_layout.tsx` conservando intactas todas las pantallas anteriores.
2. **Implementación:** Programamos en `catastroDb.ts` la función `eliminarAsociacionPropietarioCasa` mediante `db.runAsync('DELETE FROM propietarios_casas WHERE propietario_id = ? AND casa_ref = ?', ...)`, devolviendo el número de filas afectadas (`resultado.changes`) para informar al usuario si la relación existía o no. En `desvincular.tsx` implementamos el formulario controlado junto con una `FlatList` interactiva de asociaciones activas que permite autocompletar los campos al pulsar sobre un vínculo y verificar en tiempo real las relaciones restantes.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando el borrado de una asociación específica entre propietario y vivienda, verificando tanto en la lista de asociaciones activas como en las pestañas de «Propietarios», «Casas» y «Listado» que las entidades principales y las demás relaciones siguen intactas.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la arquitectura de la aplicación catastral manteniendo intactas las entidades principales:

### 📂 Archivos Creados y Actualizados
* **`src/db/catastroDb.ts`:** Incorpora las funciones `listarAsociaciones()` y `eliminarAsociacionPropietarioCasa()` para consultar y eliminar registros únicamente en la tabla intermedia `propietarios_casas`.
* **`src/app/tabs/p38/desvincular.tsx`:** Nueva pestaña con formulario por identificador de propietario y referencia catastral, validación de borrado y listado reactivo de asociaciones vigentes.
* **`src/app/tabs/p38/_layout.tsx`:** Añade la quinta pestaña («Desvincular») al navegador inferior `Tabs` manteniendo el resto de secciones.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier39.png)

---

# Tarea 40:

## 🎯 1. Objetivo de la tarea
El objetivo de esta actividad es implementar **transacciones atómicas** en **`expo-sqlite`** mediante el método **`withExclusiveTransactionAsync`**, partiendo de la aplicación de propietarios y casas. Para ello, se desarrolla la función de acceso a datos **`saveAtOnce(casas: Casa[])`**, que garantiza que un conjunto de viviendas se inserte en bloque o que, ante cualquier fallo (como una clave primaria duplicada), se revierta toda la operación (`rollback`) sin dejar registros guardados a medias.

---

## 🛠️ 2. Desarrollo y Pasos Seguidos

1. **Creación:** Ampliación del módulo de persistencia `src/db/catastroDb.ts` (añadiendo la función transaccional `saveAtOnce`), creación de la nueva pestaña `src/app/tabs/p38/lote.tsx` y registro del acceso en `src/app/tabs/p38/_layout.tsx` conservando intactas todas las pantallas anteriores.
2. **Implementación:** Programamos en `catastroDb.ts` la función `saveAtOnce` ejecutando el bucle de sentencias `INSERT INTO casas` sobre el objeto transaccional `tx` dentro de `db.withExclusiveTransactionAsync`. En `lote.tsx` implementamos dos botones de prueba: uno que inserta un lote válido de tres inmuebles (`TX-101`, `TX-102` y `TX-103`) y otro que fuerza un error controlado de clave primaria duplicada (`TX-201`), capturando la excepción para mostrar un mensaje claro al usuario y refrescando el listado de la tabla `casas` mediante `FlatList`.
3. **Pruebas:** Ejecución en dispositivo móvil mediante Expo Go comprobando ambos escenarios: al ejecutar el lote con referencia repetida se revierte toda la transacción y no se inserta ninguna vivienda (`TX-201` no aparece en la tabla), mientras que al ejecutar el lote válido se confirman y muestran los tres registros de forma simultánea.

---

## 💻 3. Código Implementado

Para esta práctica se ha ampliado la capa de acceso a datos y el navegador de pestañas de la aplicación catastral:

### 📂 Archivos Creados y Actualizados
* **`src/db/catastroDb.ts`:** Incorpora la función `saveAtOnce(casas: Casa[])` que agrupa las inserciones en una transacción exclusiva mediante `withExclusiveTransactionAsync`.
* **`src/app/tabs/p38/lote.tsx`:** Nueva pestaña de pruebas que permite ejecutar tanto el guardado en bloque válido como el caso de error controlado por clave duplicada, mostrando en tiempo real el estado de la tabla `casas`.
* **`src/app/tabs/p38/_layout.tsx`:** Añade la pestaña («Lote TX») al navegador inferior `Tabs` manteniendo el resto de secciones.

---

## 📸 4. Resultado (Capturas de pantalla)

![](./img/dossier40.png)

---

















