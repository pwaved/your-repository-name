export interface Pokemon {
  name: string;
  url: string;
}

export interface PokemonDetails {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: {
    type: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  abilities: {
    ability: {
      name: string;
    };
  }[];
}

export interface PokemonType {
  name: string;
  url: string;
}

export interface DamageRelations {
  double_damage_from: { name: string }[];
  double_damage_to: { name: string }[];
  half_damage_from: { name: string }[];
  half_damage_to: { name: string }[];
  no_damage_from: { name: string }[];
  no_damage_to: { name: string }[];
}

export interface TypeDetails {
  name: string;
  damage_relations: DamageRelations;
}

// This will represent a Pokémon in battle
export interface Fighter extends PokemonDetails {

  currentHp: number;
  maxHp: number;
}