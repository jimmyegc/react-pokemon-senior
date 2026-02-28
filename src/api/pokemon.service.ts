import axios from 'axios'
import { PokemonResponse } from '../types/pokemon'

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2'
})

export const fetchPokemons = async (): Promise<PokemonResponse> => {
  const { data } = await api.get('/pokemon?limit=150')
  return data
}

export const fetchPokemonByName = async (name: string) => {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name}`
  )

  if (!res.ok) throw new Error("Pokemon not found")

  return res.json()
}