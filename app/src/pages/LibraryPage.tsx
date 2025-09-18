import { useState, useMemo } from 'react';
import { Filter, BookOpen, Eye, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { BookCard } from '../components/BookCard';
import { Book, UserBook, useUser } from '../contexts/UserContext';
import { toast } from "sonner@2.0.3";

interface LibraryPageProps {
  onViewDetails: (book: Book | UserBook) => void;
}

type FilterStatus = 'all' | 'reading' | 'want-to-read' | 'read';

export function LibraryPage({ onViewDetails }: LibraryPageProps) {
  const { myLibrary, updateBookStatus, removeBookFromLibrary, isAuthenticated } = useUser();
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [sortBy, setSortBy] = useState<'date-added' | 'title' | 'author'>('date-added');

  const handleUpdateBookStatus = (bookId: string, status: UserBook['status']) => {
    const book = myLibrary.find(b => b.id === bookId);
    updateBookStatus(bookId, status);
    
    if (book) {
      const statusLabels = {
        'reading': 'Lendo',
        'want-to-read': 'Quero Ler',
        'read': 'Já Li',
      };
      
      toast.success(`📝 Status alterado para "${statusLabels[status]}"!`, {
        description: `"${book.title}" foi atualizado na sua biblioteca.`,
        duration: 4000,
      });
    }
  };

  const handleRemoveFromLibrary = (bookId: string) => {
    const book = myLibrary.find(b => b.id === bookId);
    removeBookFromLibrary(bookId);
    
    if (book) {
      toast.success(`🗑️ "${book.title}" removido da biblioteca!`, {
        description: 'O livro foi removido da sua biblioteca.',
        duration: 4000,
      });
    }
  };

  const filteredAndSortedBooks = useMemo(() => {
    let filtered = [...myLibrary];

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(book => book.status === filterStatus);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          const authorA = a.authors?.[0] || '';
          const authorB = b.authors?.[0] || '';
          return authorA.localeCompare(authorB);
        case 'date-added':
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });

    return filtered;
  }, [myLibrary, filterStatus, sortBy]);

  const getStatusCount = (status: UserBook['status']) => {
    return myLibrary.filter(book => book.status === status).length;
  };

  const statusIcons = {
    reading: BookOpen,
    'want-to-read': Eye,
    read: CheckCircle,
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12 space-y-4">
          <h2 className="text-2xl font-semibold">Faça login para ver sua biblioteca</h2>
          <p className="text-muted-foreground">
            Você precisa estar logado para gerenciar sua biblioteca pessoal
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Minha Biblioteca</h1>
        
        {myLibrary.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <div className="space-y-2">
              <h3 className="text-xl font-medium">Sua biblioteca está vazia</h3>
              <p className="text-muted-foreground">
                Comece adicionando alguns livros da página de busca
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-card border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="text-2xl font-semibold">{myLibrary.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <BookOpen className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Lendo</p>
                    <p className="text-2xl font-semibold">{getStatusCount('reading')}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-500/10 rounded-lg">
                    <Eye className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Quero Ler</p>
                    <p className="text-2xl font-semibold">{getStatusCount('want-to-read')}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Já Li</p>
                    <p className="text-2xl font-semibold">{getStatusCount('read')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters and Sorting */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filtros:</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as FilterStatus)}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os status</SelectItem>
                    <SelectItem value="reading">Lendo</SelectItem>
                    <SelectItem value="want-to-read">Quero Ler</SelectItem>
                    <SelectItem value="read">Já Li</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={(value) => setSortBy(value as typeof sortBy)}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date-added">Data de Adição</SelectItem>
                    <SelectItem value="title">Título</SelectItem>
                    <SelectItem value="author">Autor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Books Grid */}
            {filteredAndSortedBooks.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Nenhum livro encontrado</h3>
                  <p className="text-muted-foreground">
                    Tente ajustar os filtros ou adicionar mais livros à sua biblioteca
                  </p>
                </div>
                <Button variant="outline" className="cursor-pointer" onClick={() => setFilterStatus('all')}>
                  Mostrar Todos os Livros
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">
                    {filteredAndSortedBooks.length} {filteredAndSortedBooks.length === 1 ? 'livro' : 'livros'}
                    {filterStatus !== 'all' && (
                      <span className="text-muted-foreground ml-2">
                        ({filterStatus === 'reading' ? 'lendo' : 
                          filterStatus === 'want-to-read' ? 'quero ler' : 'já li'})
                      </span>
                    )}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredAndSortedBooks.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onViewDetails={onViewDetails}
                      onUpdateStatus={handleUpdateBookStatus}
                      onRemoveFromLibrary={handleRemoveFromLibrary}
                      showLibraryActions={true}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}