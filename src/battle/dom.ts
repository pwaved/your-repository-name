// src/battle/dom.ts

export const searchInput1 = document.getElementById('search-1') as HTMLInputElement;
export const searchInput2 = document.getElementById('search-2') as HTMLInputElement;
export const resultsDiv1 = document.getElementById('results-1') as HTMLDivElement;
export const resultsDiv2 = document.getElementById('results-2') as HTMLDivElement;
export const startBattleBtn = document.getElementById('start-battle-btn') as HTMLButtonElement;

export const battleArena = document.getElementById('battle-arena')!;
export const fighter1Display = document.getElementById('fighter-1-display')!;
export const fighter2Display = document.getElementById('fighter-2-display')!;
export const fighter1Hp = document.getElementById('fighter-1-hp')!;
export const fighter2Hp = document.getElementById('fighter-2-hp')!;

export const battleLogContainer = document.getElementById('battle-log-container')!;
export const battleLog = document.getElementById('battle-log')!;
export const abilityButtonsDiv = document.getElementById('ability-buttons') as HTMLDivElement;

export const radioInputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="battle-mode"]'));