import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { BookCard } from '../components/BookCard';
import { Book, UserBook, useUser } from '../contexts/UserContext';
import { toast } from "sonner@2.0.3";

interface SearchState {
  query: string;
  books: Book[];
  hasSearched: boolean;
  loading: boolean;
}

interface SearchPageProps {
  onViewDetails: (book: Book | UserBook) => void;
  searchState: SearchState;
  onSearchStateChange: (state: SearchState) => void;
  onNavigateToLogin?: () => void;
}

export function SearchPage({ onViewDetails, searchState, onSearchStateChange, onNavigateToLogin }: SearchPageProps) {
  const { addBookToLibrary, isAuthenticated } = useUser();
  
  const { query, books, loading, hasSearched } = searchState;
  
  const updateSearchState = (updates: Partial<SearchState>) => {
    onSearchStateChange({ ...searchState, ...updates });
  };

  const searchBooks = async () => {
    if (!query.trim()) return;

    updateSearchState({ loading: true, hasSearched: true });
    
    try {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20`
      );
      const data = await response.json();
      
      if (data.items) {
        const formattedBooks: Book[] = data.items.map((item: any) => ({
          id: item.id,
          title: item.volumeInfo.title || 'Título não disponível',
          authors: item.volumeInfo.authors,
          description: item.volumeInfo.description,
          imageLinks: item.volumeInfo.imageLinks,
          publishedDate: item.volumeInfo.publishedDate,
          pageCount: item.volumeInfo.pageCount,
          categories: item.volumeInfo.categories,
          averageRating: item.volumeInfo.averageRating,
          ratingsCount: item.volumeInfo.ratingsCount,
          publisher: item.volumeInfo.publisher,
        }));
        updateSearchState({ books: formattedBooks, loading: false });
      } else {
        updateSearchState({ books: [], loading: false });
      }
    } catch (error) {
      console.error('Erro ao buscar livros:', error);
      updateSearchState({ books: [], loading: false });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchBooks();
  };

  const handleAddToLibrary = (book: Book, status: UserBook['status']) => {
    addBookToLibrary(book, status);
    
    toast.success(`📚 "${book.title}" adicionado como "Quero Ler"!`, {
      description: 'O livro foi adicionado à sua biblioteca. Você pode alterar o status na sua biblioteca.',
      duration: 4000,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          Descubra Seu Próximo Livro
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Busque por milhões de livros e construa sua biblioteca pessoal
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar por título, autor, ou assunto..."
              value={query}
              onChange={(e) => updateSearchState({ query: e.target.value })}
              className="pl-10 h-12 text-base"
            />
          </div>
          <Button 
            type="submit" 
            size="lg" 
            disabled={loading || !query.trim()}
            className={`px-8 ${!(loading || !query.trim()) ? 'cursor-pointer' : ''}`}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Search className="h-4 w-4 mr-2" />
            )}
            Buscar
          </Button>
        </form>
      </div>

      {/* Results */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Buscando livros...</span>
          </div>
        </div>
      )}

      {!loading && hasSearched && books.length === 0 && (
        <div className="text-center py-12">
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Nenhum livro encontrado</h3>
            <p className="text-muted-foreground">
              Tente ajustar sua busca ou use palavras-chave diferentes
            </p>
          </div>
        </div>
      )}

      {!loading && books.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              Resultados da busca ({books.length})
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={onViewDetails}
                onAddToLibrary={isAuthenticated ? handleAddToLibrary : undefined}
                onNavigateToLogin={onNavigateToLogin}
              />
            ))}
          </div>
        </div>
      )}

      {!hasSearched && (
        <div className="text-center py-12 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-medium">Comece sua jornada literária</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Use a barra de busca acima para encontrar livros por título, autor ou assunto
            </p>
            {!isAuthenticated && (
              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg max-w-md mx-auto mt-4">
                💡 <strong>Dica:</strong> Faça login clicando em "Entrar" no canto superior direito para gerenciar sua biblioteca pessoal e acessar o menu do usuário
              </p>
            )}
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            {['Harry Potter', 'Dom Casmurro', 'O Pequeno Príncipe', 'Sherlock Holmes'].map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                onClick={() => {
                  updateSearchState({ query: suggestion });
                  setTimeout(() => {
                    // Update the query first, then search with the new query
                    const searchWithSuggestion = async () => {
                      updateSearchState({ loading: true, hasSearched: true });
                      
                      try {
                        const response = await fetch(
                          `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(suggestion)}&maxResults=20`
                        );
                        const data = await response.json();
                        
                        if (data.items) {
                          const formattedBooks: Book[] = data.items.map((item: any) => ({
                            id: item.id,
                            title: item.volumeInfo.title || 'Título não disponível',
                            authors: item.volumeInfo.authors,
                            description: item.volumeInfo.description,
                            imageLinks: item.volumeInfo.imageLinks,
                            publishedDate: item.volumeInfo.publishedDate,
                            pageCount: item.volumeInfo.pageCount,
                            categories: item.volumeInfo.categories,
                            averageRating: item.volumeInfo.averageRating,
                            ratingsCount: item.volumeInfo.ratingsCount,
                            publisher: item.volumeInfo.publisher,
                          }));
                          updateSearchState({ books: formattedBooks, loading: false });
                        } else {
                          updateSearchState({ books: [], loading: false });
                        }
                      } catch (error) {
                        console.error('Erro ao buscar livros:', error);
                        updateSearchState({ books: [], loading: false });
                      }
                    };
                    
                    searchWithSuggestion();
                  }, 100);
                }}
                className="text-sm cursor-pointer"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}