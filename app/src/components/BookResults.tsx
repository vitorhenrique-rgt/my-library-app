import React from 'react';
import { BookCard } from './BookCard';
import { Book, ReadingStatus } from '../types/book';
import { useAuth } from '../contexts/AuthContext';
import { useLibrary } from '../contexts/LibraryContext';
import { toast } from 'sonner@2.0.3';

interface BookResultsProps {
  books: Book[];
  onBookClick: (book: Book) => void;
  loading?: boolean;
}

export function BookResults({ books, onBookClick, loading }: BookResultsProps) {
  const { user } = useAuth();
  const { addBookToLibrary, isBookInLibrary } = useLibrary();

  const handleAddToLibrary = (book: Book, status: ReadingStatus) => {
    if (!user) {
      toast.error('Você precisa fazer login para adicionar livros à sua biblioteca');
      return;
    }

    addBookToLibrary(book, status);
    toast.success(`"${book.title}" foi adicionado à sua biblioteca!`);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse bg-card border border-border rounded-lg p-4"
          >
            <div className="flex gap-4">
              <div className="w-20 h-28 bg-muted rounded-md" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
                <div className="h-3 bg-muted rounded w-full" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
          <svg
            className="w-12 h-12 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Nenhum livro encontrado
        </h3>
        <p className="text-muted-foreground">
          Tente buscar por outro termo ou explore os assuntos populares
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">
          Resultados da busca ({books.length})
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onClick={() => onBookClick(book)}
            onAddToLibrary={(status) => handleAddToLibrary(book, status)}
            showAddButton={!!user}
            isInLibrary={isBookInLibrary(book.id)}
          />
        ))}
      </div>
    </div>
  );
}