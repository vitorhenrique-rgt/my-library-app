import React from 'react';
import { Star, Plus, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Book, UserBook, ReadingStatus } from '../types/book';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookCardProps {
  book: Book | UserBook;
  onClick: () => void;
  onAddToLibrary?: (status: ReadingStatus) => void;
  showAddButton?: boolean;
  isInLibrary?: boolean;
  showStatus?: boolean;
}

const statusLabels = {
  want_to_read: 'Quero Ler',
  reading: 'Lendo',
  read: 'Lido'
};

const statusColors = {
  want_to_read: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  reading: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
  read: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
};

export function BookCard({
  book,
  onClick,
  onAddToLibrary,
  showAddButton = false,
  isInLibrary = false,
  showStatus = false
}: BookCardProps) {
  const userBook = book as UserBook;
  const hasStatus = 'status' in book;

  const handleAddClick = (e: React.MouseEvent, status: ReadingStatus) => {
    e.stopPropagation();
    onAddToLibrary?.(status);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Card
      className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="space-y-4">
          {/* Parte superior: Capa à esquerda + informações básicas à direita */}
          <div className="flex gap-4">
            {/* Book Cover */}
            <div className="flex-shrink-0">
              <div className="w-20 h-28 rounded-md overflow-hidden shadow-sm bg-muted group-hover:shadow-md transition-shadow">
                {book.thumbnail ? (
                  <ImageWithFallback
                    src={book.thumbnail}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>

            {/* Informações básicas à direita da capa */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {/* Verifica se authors existe, é um array e não é nulo antes de usar join */}
                    {book.authors && Array.isArray(book.authors) && book.authors.length > 0
                      ? book.authors.join(', ')
                      : 'Autor Desconhecido'}
                  </p>
                </div>

                {/* Status Badge */}
                {showStatus && hasStatus && (
                  <Badge
                    variant="outline"
                    className={statusColors[userBook.status]}
                  >
                    {statusLabels[userBook.status]}
                  </Badge>
                )}
              </div>

              {/* Rating */}
              {book.averageRating && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {renderStars(book.averageRating)}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {book.averageRating} ({book.ratingsCount})
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Parte inferior: Informações destacadas abaixo da linha da capa (ocupando toda a largura) */}
          <div className="space-y-3 w-full">
            {/* Description */}
            {book.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {book.description}
              </p>
            )}

            {/* Categories */}
            {book.categories && book.categories.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {book.categories.slice(0, 3).map((category, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {category}
                  </Badge>
                ))}
              </div>
            )}

            {/* Add Buttons or Library Badge */}
            {showAddButton && !isInLibrary && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => handleAddClick(e, 'want_to_read')}
                  className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Quero Ler
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => handleAddClick(e, 'reading')}
                  className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Lendo
                </Button>
              </div>
            )}

            {isInLibrary && (
              <Badge variant="secondary" className="text-xs w-fit">
                Na sua biblioteca
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
