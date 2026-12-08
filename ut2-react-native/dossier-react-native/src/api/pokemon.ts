export type PokemonResumen = {
  id: string;
  nombre: string;
  imagen: string;
};

export type PokemonDetalle = {
  id: number;
  nombre: string;
  imagen: string;
  altura: number;
  peso: number;
  tipos: string[];
  habilidades: string[];
  estadisticas: { nombre: string; valor: number }[];
};

const BASE_URL = 'https://pokeapi.co/api/v2';

export async function obtenerListaPokemon(limite = 30): Promise<PokemonResumen[]> {
  const respuesta = await fetch(`${BASE_URL}/pokemon?limit=${limite}`);
  if (!respuesta.ok) {
    throw new Error('No se pudo obtener la lista de Pokémon');
  }
  const datos = await respuesta.json();

  return datos.results.map((item: { name: string; url: string }) => {
    const partes = item.url.split('/').filter(Boolean);
    const id = partes[partes.length - 1];
    return {
      id,
      nombre: item.name,
      imagen: `https://githubusercontent.com{id}.png`,
    };
  });
}

export async function obtenerDetallePokemon(idONombre: string): Promise<PokemonDetalle> {
  const respuesta = await fetch(`${BASE_URL}/pokemon/${idONombre.toLowerCase()}`);
  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los datos del Pokémon');
  }
  const data = await respuesta.json();

  const imagen =
    data.sprites?.other?.['official-artwork']?.front_default ||
    data.sprites?.front_default ||
    '';

  return {
    id: data.id,
    nombre: data.name,
    imagen,
    altura: data.height / 10,
    peso: data.weight / 10,
    tipos: data.types.map((t: { type: { name: string } }) => t.type.name),
    habilidades: data.abilities.map((a: { ability: { name: string } }) => a.ability.name),
    estadisticas: data.stats.map((s: { base_stat: number; stat: { name: string } }) => ({
      nombre: s.stat.name,
      valor: s.base_stat,
    })),
  };
}
