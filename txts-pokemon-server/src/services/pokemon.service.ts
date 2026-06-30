export interface PokemonType {
  name: string;
  color: string;
}

// STUDENT TODO: Create a PokemonMeasurement interface here.
// It should have two string fields: `metric` and `imperial`.
// Example: { metric: "0.5m", imperial: "1'08\"" }

export interface Pokemon {
  name: string;
  image: string;
  types: PokemonType[];
  // STUDENT TODO: Add `classification: string`
  // STUDENT TODO: Add `height: PokemonMeasurement`
  // STUDENT TODO: Add `weight: PokemonMeasurement`
}

const WATER = "#6890F0";
const GRASS = "#78C850";
const PURPLE = "#A040A0";
const FIRE = "#F08030";

const STARTER_POKEMON: Pokemon[] = [
  {
    name: "Squirtle",
    image: "https://www.serebii.net/scarletviolet/pokemon/new/small/007.png",
    types: [{ name: "Water", color: WATER }],
    // STUDENT TODO: Add classification, height, and weight for Squirtle
    // Hint: classification = "Tiny Turtle Pokémon"
  },
  {
    name: "Bulbasaur",
    image: "https://www.serebii.net/scarletviolet/pokemon/new/small/001.png",
    types: [
      { name: "Grass", color: GRASS },
      { name: "Poison", color: PURPLE },
    ],
    // STUDENT TODO: Add classification, height, and weight for Bulbasaur
    // Hint: classification = "Seed Pokémon"
  },
  {
    name: "Charmander",
    image: "https://www.serebii.net/scarletviolet/pokemon/new/small/004.png",
    types: [{ name: "Fire", color: FIRE }],
    // STUDENT TODO: Add classification, height, and weight for Charmander
    // Hint: classification = "Lizard Pokémon"
  },
];

export const getStarterPokemon = (): Pokemon[] => STARTER_POKEMON;
