export interface PokemonType {
  name: string;
  color: string;
}

export interface Pokemon {
  name: string;
  image: string;
  types: PokemonType[];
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
  },
  {
    name: "Bulbasaur",
    image: "https://www.serebii.net/scarletviolet/pokemon/new/small/001.png",
    types: [
      { name: "Grass", color: GRASS },
      { name: "Poison", color: PURPLE },
    ],
  },
  {
    name: "Charmander",
    image: "https://www.serebii.net/scarletviolet/pokemon/new/small/004.png",
    types: [{ name: "Fire", color: FIRE }],
  },
];

export const getStarterPokemon = (): Pokemon[] => STARTER_POKEMON;
