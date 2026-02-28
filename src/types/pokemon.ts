export interface Pokemon {
  name: string;
  url: string;
  thubnail: string;
}

export interface PokemonResponse {
  results: Pokemon[];
}