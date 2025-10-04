import React, { useState, useMemo } from 'react';
import { Search, Filter, BookOpen, Clock, CheckCircle, Eye } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { BookCard } from './BookCard';
import { useLibrary } from '../contexts/LibraryContext';
import { ReadingStatus } from '../types/book';

interface MyLibraryProps {
  onBookClick: (book: any) => void;
}

const statusLabels = {
  want_to_read: 'Quero Ler',
  reading: 'Lendo',
  read: 'Lido',
  all: 'Todos'
};

const statusIcons = {
  want_to_read: BookOpen,
  reading: Clock,
  read: CheckCircle
};

export function MyLibrary({ onBookClick }: MyLibraryProps) {
  const { userBooks } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReadingStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'title' | 'author' | 'addedDate'>('addedDate');

  const filteredAndSortedBooks = useMemo(() => {
    let filtered = userBooks.filter(book => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    // Sort books
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.authors[0].localeCompare(b.authors[0]);
        case 'addedDate':
          return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [userBooks, searchQuery, statusFilter, sortBy]);

  const getBooksByStatus = (status: ReadingStatus) => {
    return userBooks.filter(book => book.status === status).length;
  };

  const stats = {
    total: userBooks.length,
    want_to_read: getBooksByStatus('want_to_read'),
    reading: getBooksByStatus('reading'),
    read: getBooksByStatus('read')
  };

  if (userBooks.length === 0) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
            <BookOpen className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-3">
            Sua biblioteca está vazia
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Comece adicionando livros à sua biblioteca. Busque por seus títulos favoritos 
            e organize sua leitura!
          </p>
          <Button className="hover:scale-105 transition-transform">
            <Search className="h-4 w-4 mr-2" />
            Buscar Livros
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Library Stats - Horizontal Layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Card className="border-border">
          <CardContent className="p-3">
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 bg-primary/10 rounded-full">
                <BookOpen className="h-3 w-3 text-primary" />
              </div>
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold text-foreground leading-none">{stats.total}</p>
                <p className="text-xs text-muted-foreground leading-none">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-3">
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 bg-blue-500/10 rounded-full">
                <Eye className="h-3 w-3 text-blue-500" />
              </div>
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold text-foreground leading-none">{stats.want_to_read}</p>
                <p className="text-xs text-muted-foreground leading-none">Quero Ler</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-3">
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 bg-orange-500/10 rounded-full">
                <Clock className="h-3 w-3 text-orange-500" />
              </div>
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold text-foreground leading-none">{stats.reading}</p>
                <p className="text-xs text-muted-foreground leading-none">Lendo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-3">
            <div className="flex items-center justify-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 bg-green-500/10 rounded-full">
                <CheckCircle className="h-3 w-3 text-green-500" />
              </div>
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold text-foreground leading-none">{stats.read}</p>
                <p className="text-xs text-muted-foreground leading-none">Lido</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search - Compact */}
      <Card className="border-border">
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar na biblioteca..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input-background"
              />
            </div>

            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={(value: ReadingStatus | 'all') => setStatusFilter(value)}>
              <SelectTrigger className="bg-input-background w-full lg:w-48">
                <SelectValue placeholder="Filtrar por status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os livros</SelectItem>
                <SelectItem value="want_to_read">Quero Ler</SelectItem>
                <SelectItem value="reading">Lendo</SelectItem>
                <SelectItem value="read">Lido</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(value: 'title' | 'author' | 'addedDate') => setSortBy(value)}>
              <SelectTrigger className="bg-input-background w-full lg:w-48">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="addedDate">Data de Adição</SelectItem>
                <SelectItem value="title">Título</SelectItem>
                <SelectItem value="author">Autor</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Quick Status Filters */}
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={statusFilter === 'all' ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs"
              onClick={() => setStatusFilter('all')}
            >
              Todos ({stats.total})
            </Badge>
            <Badge
              variant={statusFilter === 'want_to_read' ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs"
              onClick={() => setStatusFilter('want_to_read')}
            >
              Quero Ler ({stats.want_to_read})
            </Badge>
            <Badge
              variant={statusFilter === 'reading' ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs"
              onClick={() => setStatusFilter('reading')}
            >
              Lendo ({stats.reading})
            </Badge>
            <Badge
              variant={statusFilter === 'read' ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs"
              onClick={() => setStatusFilter('read')}
            >
              Lido ({stats.read})
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      {filteredAndSortedBooks.length === 0 ? (
        <div className="text-center py-8">
          <h3 className="text-lg font-medium text-foreground mb-2">
            Nenhum livro encontrado
          </h3>
          <p className="text-muted-foreground">
            Tente ajustar os filtros de busca ou status
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            {statusFilter === 'all' 
              ? `Seus livros (${filteredAndSortedBooks.length})`
              : `${statusLabels[statusFilter]} (${filteredAndSortedBooks.length})`
            }
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onClick={() => onBookClick(book)}
                showStatus={true}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}