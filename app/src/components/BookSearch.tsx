import { Search } from 'lucide-react'
import React, { useState } from 'react'
import { useBooks } from '../hooks/useBooks'
import { Button } from './ui/button'
import { Input } from './ui/input'

interface BookSearchProps {
  onResults: (books: any[]) => void
  hasResults?: boolean
}

// Define a estrutura de dados esperada da API do Google Books
interface GoogleBook {
  id: string
  volumeInfo: {
    title: string
    authors?: string[]
    description?: string
    imageLinks?: {
      thumbnail: string
    }
  }
}

export function BookSearch({ onResults, hasResults = false }: BookSearchProps) {
  const [query, setQuery] = useState('')
  const { searchBooks, loading } = useBooks()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      const results = await searchBooks(query)
      onResults(results)
      console.log(results)
    }
  }

  const handleSuggestionClick = async (suggestion: string) => {
    setQuery(suggestion)
    const results = await searchBooks(suggestion)
    onResults(results)
  }

  const suggestions = [
    'Harry Potter',
    'Dom Casmurro',
    'O Pequeno Príncipe',
    'Sherlock Holmes',
  ]

  return (
    <div className="w-full max-w-3xl mx-auto space-y-12 py-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-foreground">
          Descubra Seu Próximo Livro
        </h1>
        <p className="text-xl text-muted-foreground">
          Busque por milhões de livros e construa sua biblioteca pessoal
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar por título, autor, ou assunto..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-12 pr-4 h-12 text-lg bg-background border-2 border-border focus:border-primary"
                disabled={loading}
              />
            </div>
            <Button
              type="submit"
              className="h-12 px-8 text-lg font-medium"
              disabled={loading || !query.trim()}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Buscando...
                </div>
              ) : (
                'Buscar'
              )}
            </Button>
          </div>
        </form>
      </div>

      {/* Getting Started Section - Only show when there are no results */}
      {!hasResults && (
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">
            Comece sua jornada literária
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Use a barra de busca acima para encontrar livros por título, autor
            ou assunto
          </p>

          {/* Tip */}
          <div className="bg-accent/50 border border-border rounded-lg p-4 max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground">
              💡 <strong>Dica:</strong> Faça login clicando em "Entrar" no canto
              superior direito para gerenciar sua biblioteca pessoal e acessar o
              menu do usuário
            </p>
          </div>

          {/* Book Suggestions */}
          <div className="flex flex-wrap gap-3 justify-center pt-4">
            {suggestions.map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                onClick={() => handleSuggestionClick(suggestion)}
                className="hover:bg-primary hover:text-primary-foreground transition-colors"
                disabled={loading}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
