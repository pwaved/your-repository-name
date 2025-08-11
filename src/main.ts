import { fetchAllPokemon, fetchPokemonTypes, fetchPokemonByType } from './api';
import { displayPokemon, populateTypeFilter } from './ui';

import type { Pokemon } from './types';

// Global state
let allPokemon: Pokemon[] = [];

// DOM Elements
const searchBar = document.getElementById('search-bar') as HTMLInputElement;
const typeFilter = document.getElementById('type-filter') as HTMLSelectElement;
const loader = document.getElementById('loader')!;
const pokedexGrid = document.getElementById('pokedex-grid')!;

// Filters and searches Pokémon based on user input
const filterAndSearchPokemon = async () => {
  const searchTerm = searchBar.value.toLowerCase();
  const selectedType = typeFilter.value;

  let filteredPokemon: Pokemon[];

  if (selectedType !== 'all') {
    loader.style.display = 'block';
    pokedexGrid.innerHTML = '';
    const pokemonFromType = await fetchPokemonByType(selectedType);
    // The API for types gives us a list that might not be in our original 151
    // So we filter our master list to only include those that match by name
    filteredPokemon = allPokemon.filter(p => 
      pokemonFromType.some((pt: any) => pt.name === p.name)
    );
  } else {
    filteredPokemon = allPokemon;
  }

  if (searchTerm) {
    filteredPokemon = filteredPokemon.filter(pokemon => pokemon.name.includes(searchTerm));
  }

  displayPokemon(filteredPokemon);
};

// Initializes the application
const initializeApp = async () => {

  // Fetch initial data in parallel
  const [pokemonData, typesData] = await Promise.all([
    fetchAllPokemon(),
    fetchPokemonTypes()
  ]);

  allPokemon = pokemonData;
  displayPokemon(allPokemon);
  populateTypeFilter(typesData);

  // Add event listeners for filtering
  searchBar.addEventListener('input', filterAndSearchPokemon);
  typeFilter.addEventListener('change', filterAndSearchPokemon);
};

// Run the app
document.addEventListener('DOMContentLoaded', initializeApp);
