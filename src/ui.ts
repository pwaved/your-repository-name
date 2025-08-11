import type { Pokemon, PokemonDetails } from './types';
import { fetchPokemonDetails } from './api';

// DOM Elements
const pokedexGrid = document.getElementById('pokedex-grid')!;
const loader = document.getElementById('loader')!;
const modal = document.getElementById('modal')!;
const modalBody = document.getElementById('modal-body')!;
const modalClose = document.getElementById('modal-close')!;
const typeFilter = document.getElementById('type-filter') as HTMLSelectElement;

// Map Pokémon types to Tailwind CSS background colors
const typeColors: { [key: string]: string } = {
    normal: 'bg-gray-500',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-500',
    grass: 'bg-green-500',
    ice: 'bg-cyan-500',
    fighting: 'bg-orange-500',
    poison: 'bg-purple-500',
    ground: 'bg-amber-500',
    flying: 'bg-indigo-500',
    psychic: 'bg-pink-500',
    bug: 'bg-lime-500',
    rock: 'bg-gray-600',
    ghost: 'bg-violet-500',
    dragon: 'bg-fuchsia-500',
    dark: 'bg-gray-800',
    steel: 'bg-gray-400',
    fairy: 'bg-rose-500',
};

// Displays a list of Pokémon in the main grid
export const displayPokemon = async (pokemonList: Pokemon[]) => {
  pokedexGrid.innerHTML = '';
  loader.style.display = 'block';

  for (const pokemon of pokemonList) {
    const details = await fetchPokemonDetails(pokemon.url);
    if (details) {
      const pokemonCard = document.createElement('div');
      pokemonCard.className = 'pokemon-card dark:bg-gray-400 rounded-lg shadow-md p-4 flex flex-col items-center cursor-pointer transform hover:scale-105 transition-transform';
      
      const typeBadges = details.types.map(typeInfo => {
        const color = typeColors[typeInfo.type.name] || 'bg-gray-500';
        return `<span class="${color} text-white text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">${typeInfo.type.name}</span>`;
      }).join('');

      pokemonCard.innerHTML = `
        <img src="${details.sprites.front_default}" alt="${details.name}" class="w-24 h-24">
        <h2 class="text-lg font-bold capitalize mt-2">${details.name}</h2>
        <p class="text-sm text-gray-500 dark:text-gray-400">#${details.id.toString().padStart(3, '0')}</p>
        <div class="mt-2">${typeBadges}</div>
      `;
      pokemonCard.addEventListener('click', () => showModal(details));
      pokedexGrid.appendChild(pokemonCard);
    }
  }

  loader.style.display = 'none';
};

// Shows the modal with detailed Pokémon information
export const showModal = (details: PokemonDetails) => {
  const typeBadges = details.types.map(typeInfo => {
    const color = typeColors[typeInfo.type.name] || 'bg-gray-500';
    return `<span class="${color} text-white text-sm font-semibold mr-2 px-3 py-1 rounded-full">${typeInfo.type.name}</span>`;
  }).join('');

  modalBody.innerHTML = `
    <h2 class="text-3xl font-bold capitalize text-center mb-4">${details.name}</h2>
    <img src="${details.sprites.front_default}" alt="${details.name}" class="w-48 h-48 mx-auto mb-4">
    <div class="text-center mb-4">${typeBadges}</div>
    <div>
      <h3 class="text-xl font-bold mb-2">Stats</h3>
      <ul>
        ${details.stats.map(statInfo => `
          <li class="flex justify-between">
            <span class="capitalize">${statInfo.stat.name.replace('-', ' ')}</span>
            <span>${statInfo.base_stat}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

// Hides the modal
export const hideModal = () => {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
};

// Populates the type filter dropdown
export const populateTypeFilter = (types: { name: string }[]) => {
    types.forEach(type => {
        const option = document.createElement('option');
        option.value = type.name;
        option.textContent = type.name.charAt(0).toUpperCase() + type.name.slice(1);
        typeFilter.appendChild(option);
    });
};

// Add event listeners for modal
modalClose.addEventListener('click', hideModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    hideModal();
  }
});