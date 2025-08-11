// src/battle/components/autocomplete.ts

import type { Pokemon } from '../../types';

// Helper to capitalize strings
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const setupSearch = (
  input: HTMLInputElement,
  resultsDiv: HTMLDivElement,
  allPokemon: Pokemon[],
  onSelect: (pokemon: Pokemon) => void
) => {
  let filtered: Pokemon[] = [];
  let activeIndex = -1;

  const renderResults = () => {
    resultsDiv.innerHTML = '';
    if (filtered.length === 0) {
      resultsDiv.innerHTML = '<p class="p-2 text-gray-500">No matches found.</p>';
      return;
    }

    filtered.forEach((pokemon, i) => {
      const div = document.createElement('div');
      div.className = 'p-2 cursor-pointer hover:bg-gray-700 border-t border-gray-600 result-item';
      div.dataset.index = String(i);
      div.dataset.name = pokemon.name;
      div.textContent = cap(pokemon.name);
      resultsDiv.appendChild(div);
    });

    activeIndex = -1;
    updateActive();
  };

  const updateActive = () => {
    Array.from(resultsDiv.querySelectorAll<HTMLElement>('.result-item')).forEach((el, idx) => {
      if (idx === activeIndex) el.classList.add('bg-gray-700');
      else el.classList.remove('bg-gray-700');
    });
    const activeEl = resultsDiv.querySelector<HTMLElement>('.result-item:nth-child(' + (activeIndex + 1) + ')');
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
  };
  
  const selectAndClose = (pokemon: Pokemon) => {
      input.value = cap(pokemon.name);
      resultsDiv.innerHTML = '';
      resultsDiv.classList.add('hidden');
      onSelect(pokemon);
  }

  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();
    resultsDiv.innerHTML = '';
    filtered = [];

    if (!query) {
      resultsDiv.classList.add('hidden');
      return;
    }

    filtered = allPokemon.filter(p => p.name.startsWith(query)).slice(0, 7);
    resultsDiv.classList.remove('hidden');
    renderResults();
  });

  input.addEventListener('keydown', (e) => {
    if (resultsDiv.classList.contains('hidden')) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length === 0) return;
      activeIndex = Math.min(filtered.length - 1, activeIndex + 1);
      updateActive();
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length === 0) return;
      activeIndex = Math.max(0, activeIndex - 1);
      updateActive();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered.length === 0) {
        const exact = allPokemon.find(p => p.name.toLowerCase() === input.value.trim().toLowerCase());
        if (exact) selectAndClose(exact);
        return;
      }
      const chosen = (activeIndex >= 0 ? filtered[activeIndex] : filtered[0]);
      if (chosen) selectAndClose(chosen);
    }
  });

  resultsDiv.addEventListener('pointerdown', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('.result-item');
    if (!target) return;
    const idx = Number(target.dataset.index);
    const pokemon = filtered[idx];
    if (pokemon) {
      e.preventDefault();
      selectAndClose(pokemon);
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (!input.contains(event.target as Node) && !resultsDiv.contains(event.target as Node)) {
      resultsDiv.classList.add('hidden');
    }
  });

  input.addEventListener('blur', () => {
    const val = input.value.trim().toLowerCase();
    if (!val) return;
    const exact = allPokemon.find(p => p.name.toLowerCase() === val);
    if (exact) {
      setTimeout(() => selectAndClose(exact), 0);
    }
  });
};