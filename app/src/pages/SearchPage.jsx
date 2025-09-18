import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { BookCard } from '../components/BookCard';
import { useUser } from '../contexts/UserContext';

export function SearchPage({ onViewDetails, searchState, onSearchStateChange, onNavigateToLogin }) {
  const { mockBooks } = useUser();
  const [localQuery, setLocalQuery] = useState(searchState.query || '');

  const handleSearch = async () => {
    if (!localQuery.trim()) return;

    onSearchStateChange({
      ...searchState,
      loading: true,
      query: localQuery
    });

    // Simulate API call delay
    setTimeout(() => {
      // Filter mock books based on query
      const filteredBooks = mockBooks.filter(book => 
        book.title.toLowerCase().includes(localQuery.toLowerCase()) ||
        book.authors?.some(author => 
          author.toLowerCase().includes(localQuery.toLowerCase())
        ) ||
        book.description?.toLowerCase().includes(localQuery.toLowerCase())
      );

      onSearchStateChange({
        query: localQuery,
        books: filteredBooks,
        hasSearched: true,
        loading: false
      });
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
      {/* Search Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
            <Search className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            Descubra Seu Próximo Livro
          </h1>
        </div>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Explore milhares de livros e encontre suas próximas leituras favoritas em nossa biblioteca digital
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar por título, autor ou assunto..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-12 pr-4 py-3 text-base border-2 border-border focus:border-primary/50 bg-input-background rounded-xl shadow-sm transition-all"
                disabled={searchState.loading}
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={searchState.loading || !localQuery.trim()}
              className="px-8 py-3 cursor-pointer bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-md rounded-xl font-medium transition-all duration-200"
            >
              {searchState.loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Buscando...
                </>
              ) : (
                <>
                  <Search className="h-5 w-5 mr-2" />
                  Buscar
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {searchState.hasSearched && (
        <div className="space-y-6">
          {/* Results header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {searchState.loading ? (
                'Buscando...'
              ) : (
                `${searchState.books.length} resultado${searchState.books.length !== 1 ? 's' : ''} para "${searchState.query}"`
              )}
            </h2>
          </div>

          {/* Loading state */}
          {searchState.loading && (
            <div className="flex justify-center py-12">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Buscando livros...</span>
              </div>
            </div>
          )}

          {/* Results grid */}
          {!searchState.loading && searchState.books.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchState.books.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={onViewDetails}
                  onNavigateToLogin={onNavigateToLogin}
                />
              ))}
            </div>
          )}

          {/* No results */}
          {!searchState.loading && searchState.books.length === 0 && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Nenhum resultado encontrado</h3>
                <p className="text-muted-foreground mb-6">
                  Não encontramos livros que correspondam à sua busca por "{searchState.query}".
                </p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Tente:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Verificar a ortografia</li>
                    <li>Usar termos mais gerais</li>
                    <li>Buscar por autor ou gênero</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Welcome message for first time users */}
      {!searchState.hasSearched && (
        <div className="text-center py-12">
          <div className="max-w-2xl mx-auto">
            <Search className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Bem-vindo à BibliotecaApp</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Use a barra de busca acima para encontrar livros por título, autor ou assunto. 
              Você pode adicionar livros à sua biblioteca pessoal e acompanhar seu progresso de leitura.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-xl bg-gradient-to-br from-accent to-accent/80 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  <Search className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-medium mb-2 text-foreground">Busque Livros</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Encontre livros por título, autor ou categoria
                </p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-accent to-accent/80 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-gradient-to-br from-coral to-coral/80 rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  <span className="text-white text-lg">📚</span>
                </div>
                <h3 className="font-medium mb-2 text-foreground">Organize sua Biblioteca</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Marque livros como "Quero Ler", "Lendo" ou "Já Li"
                </p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-accent to-accent/80 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald to-emerald/80 rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  <span className="text-white text-lg">⭐</span>
                </div>
                <h3 className="font-medium mb-2 text-foreground">Avalie e Comente</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dê notas e escreva resenhas dos livros que leu
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}