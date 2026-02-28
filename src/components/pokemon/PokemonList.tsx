import { Pokemon } from '../../types/pokemon'
import { PokemonCard } from './PokemonCard'

interface Props {
  pokemons: Pokemon[]
}

export const PokemonList = ({ pokemons }: Props) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
    {pokemons.map(p => (
      <PokemonCard key={p.name} {...p} />
    ))}
  </div>
)