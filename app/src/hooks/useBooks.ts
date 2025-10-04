import axios from 'axios'
import { useState } from 'react'

const GOOGLE_BOOKS_API_URL = 'https://www.googleapis.com/books/v1/volumes'

export function useBooks() {
  const [loading, setLoading] = useState(false)

  const searchBooks = async (query: string) => {
    setLoading(true)
    try {
      const response = await axios.get(GOOGLE_BOOKS_API_URL, {
        params: {
          q: query,
          maxResults: 1, // Ajuste conforme necessário
        },
      })
      setLoading(false)
      return response.data.items || [] // Retorna um array vazio se não houver resultados
    } catch (error) {
      console.error('Erro ao buscar livros:', error)
      setLoading(false)
      return [] // Retorna um array vazio em caso de erro
    }
  }

  return { searchBooks, loading }
}
