import { useQuery } from '@tanstack/react-query'
import { fetchPokemons } from '../api/pokemon.service'
import { Pokemon } from '../types/pokemon'

export const usePokemons = (search: string) => {
  return useQuery<Pokemon[]>({
    queryKey: ['pokemons', search],
    queryFn: async () => {
      const data = await fetchPokemons()      
      return data.results.filter(p =>
        p.name.includes(search.toLowerCase())
      )
      .map(pokemon => ({
        ...pokemon,
        thumbnail: `https://img.pokemondb.net/artwork/${pokemon.name}.jpg`
      }))
    }
  })
}

