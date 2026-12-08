export type Mascota = {
  id: string;
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  peso: string;
  descripcion: string;
  icono: 'paw' | 'fish' | 'bug';
  color: string;
};

export const MASCOTAS: Mascota[] = [
  {
    id: '1',
    nombre: 'Luna',
    especie: 'Perro',
    raza: 'Golden Retriever',
    edad: '3 años',
    peso: '28 kg',
    descripcion: 'Muy juguetona, cariñosa y le encanta pasear por el parque.',
    icono: 'paw',
    color: '#ef6c00',
  },
  {
    id: '2',
    nombre: 'Milo',
    especie: 'Gato',
    raza: 'Siamés',
    edad: '2 años',
    peso: '4.5 kg',
    descripcion: 'Curioso, tranquilo y fanático de dormir al sol.',
    icono: 'paw',
    color: '#1565c0',
  },
  {
    id: '3',
    nombre: 'Nemo',
    especie: 'Pez',
    raza: 'Pez Payaso',
    edad: '1 año',
    peso: '0.2 kg',
    descripcion: 'Activo y colorido, nada constantemente entre las plantas.',
    icono: 'fish',
    color: '#00838f',
  },
  {
    id: '4',
    nombre: 'Rocky',
    especie: 'Perro',
    raza: 'Bulldog Francés',
    edad: '4 años',
    peso: '12 kg',
    descripcion: 'Sociable, dormilón y muy fiel con toda la familia.',
    icono: 'paw',
    color: '#2e7d32',
  },
];
