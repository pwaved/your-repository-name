// src/battle/battle.ts

import { fetchAllPokemon } from '../api';
import type { Fighter, Pokemon } from '../types';
import * as dom from './dom';
import { setupSearch } from './components/autocomplete';
import * as battleUI from './components/battleUI';
import { runBattle } from './logic/battleEngine';

// State
let allPokemon: Pokemon[] = [];
let selectedFighter1: Pokemon | null = null;
let selectedFighter2: Pokemon | null = null;
let battleMode: "auto" | "abilities" = "auto";

// Helper to capitalize strings
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const checkSelections = () => {
  if (selectedFighter1 && selectedFighter2 && selectedFighter1.name !== selectedFighter2.name) {
    dom.startBattleBtn.disabled = false;
  } else {
    dom.startBattleBtn.disabled = true;
  }
};

const selectPokemonForPlayer1 = (pokemon: Pokemon) => {
  selectedFighter1 = pokemon;
  dom.searchInput1.value = cap(pokemon.name);
  dom.resultsDiv1.classList.add('hidden');
  checkSelections();
};

const selectPokemonForPlayer2 = (pokemon: Pokemon) => {
  selectedFighter2 = pokemon;
  dom.searchInput2.value = cap(pokemon.name);
  dom.resultsDiv2.classList.add('hidden');
  checkSelections();
};

const handleStartBattle = () => {
  // Disable UI elements before starting
  dom.startBattleBtn.disabled = true;
  dom.radioInputs.forEach(r => r.disabled = true);
  dom.searchInput1.disabled = true;
  dom.searchInput2.disabled = true;
  dom.battleArena.classList.remove('hidden');
  dom.battleLogContainer.classList.remove('hidden');
  dom.battleLog.innerHTML = '';
  
  runBattle(selectedFighter1!, selectedFighter2!, battleMode, {
    logMessage: battleUI.logMessage,
    updateHPDisplay: battleUI.updateHPDisplay,
    displayFighter: (_hpContainer, _spriteContainer, fighter) => {
      // This logic correctly maps the fighter data to the specific DOM elements
      if (fighter.name === selectedFighter1!.name) {
        battleUI.displayFighter(dom.fighter1Hp, dom.fighter1Display, fighter);
      } else {
        battleUI.displayFighter(dom.fighter2Hp, dom.fighter2Display, fighter);
      }
    },
    waitForAbilitySelection: battleUI.waitForAbilitySelection,
    // This function now returns the correct HP element for a fighter
    getFighterHpContainer: (fighter: Fighter): HTMLElement => {
      if (fighter.name === selectedFighter1!.name) {
        return dom.fighter1Hp;
      } else {
        return dom.fighter2Hp;
      }
    }
  }).finally(() => {
    // Re-enable UI elements after battle is over
    dom.radioInputs.forEach(r => r.disabled = false);
    dom.searchInput1.disabled = false;
    dom.searchInput2.disabled = false;
    checkSelections();
  });
};

const initialize = async () => {
  allPokemon = await fetchAllPokemon();
  
  setupSearch(dom.searchInput1, dom.resultsDiv1, allPokemon, selectPokemonForPlayer1);
  setupSearch(dom.searchInput2, dom.resultsDiv2, allPokemon, selectPokemonForPlayer2);

  dom.startBattleBtn.addEventListener('click', handleStartBattle);
  dom.radioInputs.forEach(r => r.addEventListener('change', () => {
    battleMode = (r.value as "auto" | "abilities");
  }));

  // Add this line to set the initial button state
  checkSelections(); 
};

initialize();