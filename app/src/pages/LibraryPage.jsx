import { useState, useMemo } from 'react';
import { Library, Filter, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { BookCard } from '../components/BookCard';
import { useUser } from '../contexts/UserContext';

export function LibraryPage({ onViewDetails }) {
  const { myLibrary } = useUser();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { key: 'all', label: 'Todos', count: myLibrary.length },
    { key: 'reading', label: 'Lendo', count: myLibrary.filter(book => book.status === 'reading').length },
    { key: 'want-to-read', label: 'Quero Ler', count: myLibrary.filter(book => book.status === 'want-to-read').length },
    { key: 'read', label: 'Já Li', count: myLibrary.filter(book => book.status === 'read').length },
  ];

  const filteredBooks = useMemo(() => {
    let books = myLibrary;

    // Filter by status
    if (activeFilter !== 'all') {
      books = books.filter(book => book.status === activeFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      books = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.authors?.some(author => author.toLowerCase().includes(query)) ||
        book.description?.toLowerCase().includes(query)
      );
    }

    return books;
  }, [myLibrary, activeFilter, searchQuery]);

  if (myLibrary.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <Library className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-4">Sua biblioteca está vazia</h2>
            <p className="text-muted-foreground mb-8">
              Comece adicionando alguns livros à sua biblioteca pessoal. 
              Use a busca para encontrar livros interessantes!
            </p>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="p-4 bg-muted/50 rounded-lg text-left">
                <h3 className="font-medium mb-2">Como adicionar livros:</h3>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Vá para a página de busca</li>
                  <li>Procure por um livro interessante</li>
                  <li>Clique em "Saiba mais" no livro</li>
                  <li>Use o botão "Adicionar à Biblioteca"</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
            <Library className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Minha Biblioteca</h1>
            <p className="text-muted-foreground">
              Gerencie seus livros e acompanhe seu progresso de leitura
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 mb-8">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar na biblioteca..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 mr-4">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Filtrar por:</span>
          </div>
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilter === filter.key ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter.key)}
              className="cursor-pointer"
            >
              {filter.label}
              {filter.count > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-background/20 rounded-full">
                  {filter.count}
                </span>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {/* Results header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">
            {searchQuery ? (
              <>
                {filteredBooks.length} resultado{filteredBooks.length !== 1 ? 's' : ''} para "{searchQuery}"
                {activeFilter !== 'all' && (
                  <span className="text-muted-foreground"> em {filters.find(f => f.key === activeFilter)?.label}</span>
                )}
              </>
            ) : (
              <>
                {filteredBooks.length} livro{filteredBooks.length !== 1 ? 's' : ''}
                {activeFilter !== 'all' && (
                  <span className="text-muted-foreground"> - {filters.find(f => f.key === activeFilter)?.label}</span>
                )}
              </>
            )}
          </h2>
        </div>

        {/* Books grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={onViewDetails}
                showStatus={true}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhum livro encontrado</h3>
              <p className="text-muted-foreground">
                {searchQuery ? (
                  <>Nenhum livro corresponde à sua busca por "{searchQuery}"</>
                ) : (
                  <>Nenhum livro encontrado nesta categoria</>
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}