import type { Pokemon, PokemonDetails, PokemonType, TypeDetails } from './types';

const pokemonDetailsCache: { [key: string]: PokemonDetails } = {};

// Fetches the initial list of 151 Pokémon
export const fetchAllPokemon = async (): Promise<Pokemon[]> => {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching Pokémon:', error);
    return [];
  }
};

// Fetches detailed information for a single Pokémon, using a cache
export const fetchPokemonDetails = async (url: string): Promise<PokemonDetails | null> => {
    
  if (!url || !url.startsWith('https')) {
    console.error('Invalid Pokémon URL:', url);
    return null;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const data = await response.json();
    pokemonDetailsCache[url] = data;
    return data;
  } catch (error) {
    console.error('Error fetching Pokémon details:', error);
    return null;
  }
};

// Fetches all available Pokémon types
export const fetchPokemonTypes = async (): Promise<PokemonType[]> => {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/type');
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching Pokémon types:', error);
    return [];
  }
};
// Fetches Pokémon by a specific type
export const fetchPokemonByType = async (type: string): Promise<Pokemon[]> => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
        const data = await response.json();
        return data.pokemon.map((p: any) => p.pokemon);
    } catch (error) {
        console.error(`Error fetching pokemon for type ${type}:`, error);
        return [];
    }
}



const typeDetailsCache: { [key: string]: TypeDetails } = {};

export const fetchTypeDetails = async (typeName: string): Promise<TypeDetails | null> => {
  if (typeDetailsCache[typeName]) {
    return typeDetailsCache[typeName];
  }
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${typeName}`);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const data = await response.json();
    typeDetailsCache[typeName] = data;
    return data;
  } catch (error) {
    console.error(`Error fetching details for type ${typeName}:`, error);
    return null;
  }
};