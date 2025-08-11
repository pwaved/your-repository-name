// src/battle/components/battleUI.ts

import type { Fighter } from '../../types';
import { battleLog, abilityButtonsDiv } from '../dom';

export const logMessage = (message: string) => {
  const p = document.createElement('p');
  p.textContent = message;
  battleLog.appendChild(p);
  battleLog.scrollTop = battleLog.scrollHeight;
};

export const updateHPDisplay = (hpContainer: HTMLElement, fighter: Fighter) => {
  const hpBar = hpContainer.querySelector('.hp-bar-inner') as HTMLDivElement;
  const hpText = hpContainer.querySelector('.hp-text') as HTMLSpanElement;
  const percentage = (fighter.currentHp / fighter.maxHp) * 100;

  if (hpBar) hpBar.style.width = `${percentage}%`;
  if (hpText) hpText.textContent = `${fighter.currentHp} / ${fighter.maxHp}`;

  if (hpBar) {
    hpBar.classList.remove('bg-green-500', 'bg-yellow-500', 'bg-red-500');
    if (percentage > 50) hpBar.classList.add('bg-green-500');
    else if (percentage > 20) hpBar.classList.add('bg-yellow-500');
    else hpBar.classList.add('bg-red-500');
  }
};

export const displayFighter = (hpContainer: HTMLElement, spriteContainer: HTMLElement, fighter: Fighter) => {
  hpContainer.innerHTML = `
    <div class="bg-gray-900 border-2 border-gray-500 rounded-lg px-2 py-1 text-xs text-white text-center">
      <span class="font-bold capitalize">${fighter.name}</span>
      <span class="ml-2 hp-text">${fighter.currentHp} / ${fighter.maxHp}</span> HP
      <div class="w-32 bg-gray-700 h-2 rounded mt-1">
        <div class="hp-bar-inner bg-green-500 h-2 rounded transition-all duration-500" style="width: 100%;"></div>
      </div>
    </div>
  `;
  spriteContainer.innerHTML = `
    <img src="${fighter.sprites.front_default}" alt="${fighter.name}" class="w-full h-auto drop-shadow-lg">
  `;
};

export function waitForAbilitySelection(abilities: { ability: { name: string } }[]): Promise<string> {
  return new Promise(resolve => {
    abilityButtonsDiv.innerHTML = '';
    abilityButtonsDiv.classList.remove('hidden');

    abilities.forEach(a => {
      const btn = document.createElement('button');
      btn.textContent = a.ability.name;
      btn.className = "bg-blue-600 hover:bg-blue-500 text-white py-2 px-4 rounded border-2 border-blue-800";
      btn.addEventListener('click', () => {
        abilityButtonsDiv.classList.add('hidden');
        resolve(a.ability.name);
      });
      abilityButtonsDiv.appendChild(btn);
    });
  });
}