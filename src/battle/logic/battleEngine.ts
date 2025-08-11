// src/battle/logic/battleEngine.ts

import { fetchPokemonDetails, fetchTypeDetails } from '../../api';
import type { Pokemon, Fighter, PokemonDetails } from '../../types';

// Define the shape of the UI functions this engine needs
export interface BattleUI {
  logMessage: (message: string) => void;
  updateHPDisplay: (hpContainer: HTMLElement, fighter: Fighter) => void;
  displayFighter: (hpContainer: HTMLElement, spriteContainer: HTMLElement, fighter: Fighter) => void;
  waitForAbilitySelection: (abilities: { ability: { name: string } }[]) => Promise<string>;
  getFighterHpContainer: (fighter: Fighter) => HTMLElement;
}

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const getStat = (details: PokemonDetails, statName: string) =>
  details.stats.find(s => s.stat.name === statName)?.base_stat || 10;

const calculateTypeModifier = async (attackerTypes: string[], defenderTypes: string[]): Promise<number> => {
  let totalModifier = 1;
  for (const attackerType of attackerTypes) {
    const typeDetails = await fetchTypeDetails(attackerType);
    if (!typeDetails) continue;
    for (const defenderType of defenderTypes) {
      if (typeDetails.damage_relations.double_damage_to.some(t => t.name === defenderType)) totalModifier *= 2;
      if (typeDetails.damage_relations.half_damage_to.some(t => t.name === defenderType)) totalModifier *= 0.5;
      if (typeDetails.damage_relations.no_damage_to.some(t => t.name === defenderType)) totalModifier *= 0;
    }
  }
  return totalModifier;
};

export const runBattle = async (
  selectedFighter1: Pokemon,
  selectedFighter2: Pokemon,
  battleMode: "auto" | "abilities",
  ui: BattleUI
) => {
  ui.logMessage('Fetching fighter details...');

  const [details1, details2] = await Promise.all([
    fetchPokemonDetails(selectedFighter1.url),
    fetchPokemonDetails(selectedFighter2.url)
  ]);

  if (!details1 || !details2) {
    ui.logMessage('Error fetching details. Please try again.');
    return;
  }

  const fighter1: Fighter = { ...details1, maxHp: getStat(details1, 'hp') * 2, currentHp: getStat(details1, 'hp') * 2 };
  const fighter2: Fighter = { ...details2, maxHp: getStat(details2, 'hp') * 2, currentHp: getStat(details2, 'hp') * 2 };
  
  // The main script will handle mapping fighter to display, so we just call it
  ui.displayFighter(ui.getFighterHpContainer(fighter1), document.getElementById('fighter-1-display')!, fighter1);
  ui.displayFighter(ui.getFighterHpContainer(fighter2), document.getElementById('fighter-2-display')!, fighter2);
  
  ui.logMessage(`A battle begins between ${fighter1.name} and ${fighter2.name}!`);
  await delay(1200);

  let turn = getStat(details1, 'speed') >= getStat(details2, 'speed') ? 1 : 2;

  while (fighter1.currentHp > 0 && fighter2.currentHp > 0) {
    ui.logMessage(`--- Turn ${Math.floor((turn - 1) / 2) + 1} ---`);

    const attacker = turn % 2 !== 0 ? fighter1 : fighter2;
    const defender = turn % 2 !== 0 ? fighter2 : fighter1;
    const attackerDetails = turn % 2 !== 0 ? details1 : details2;
    const defenderDetails = turn % 2 !== 0 ? details2 : details1;
    
    let damage = 0;

    if (battleMode === "auto") {
      const typeModifier = await calculateTypeModifier(
        attacker.types.map(t => t.type.name),
        defender.types.map(t => t.type.name)
      );

      const attackStat = getStat(attackerDetails, 'attack');
      const defenseStat = getStat(defenderDetails, 'defense');
      damage = Math.floor(((attackStat / defenseStat) * 20) * typeModifier) + 1;

      ui.logMessage(`${attacker.name} attacks ${defender.name}!`);
      if (typeModifier > 1) ui.logMessage("It's super effective!");
      if (typeModifier < 1 && typeModifier > 0) ui.logMessage("It's not very effective...");
      if (typeModifier === 0) ui.logMessage(`It has no effect!`);
    } else {
      const chosenAbility = await ui.waitForAbilitySelection(attacker.abilities);
      damage = Math.floor(Math.random() * 20) + 5;
      ui.logMessage(`${attacker.name} uses ${chosenAbility}!`);
    }

    defender.currentHp = Math.max(0, defender.currentHp - damage);
    ui.logMessage(`${defender.name} takes ${damage} damage.`);

    const defenderHpContainer = ui.getFighterHpContainer(defender);
    ui.updateHPDisplay(defenderHpContainer, defender);
    
    await delay(1200);
    turn++;
  }

  const winner = fighter1.currentHp > 0 ? fighter1 : fighter2;
  ui.logMessage(`--- Battle Over! ---`);
  ui.logMessage(`${winner.name} is the winner!`);
};