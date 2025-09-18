import { Star, Calendar, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BookCard({ book, onViewDetails, showStatus = false, onNavigateToLogin }) {
  const isUserBook = 'status' in book;
  const thumbnail = book.imageLinks?.thumbnail || book.imageLinks?.smallThumbnail;
  const authors = book.authors?.join(', ') || 'Autor desconhecido';
  
  // Truncate description to approximately 100 characters
  const truncatedDescription = book.description 
    ? book.description.length > 100 
      ? book.description.substring(0, 100) + '...'
      : book.description
    : 'Descrição não disponível.';

  const statusLabels = {
    'reading': { label: 'Lendo', color: 'bg-primary' },
    'want-to-read': { label: 'Quero Ler', color: 'bg-coral' },
    'read': { label: 'Já Li', color: 'bg-emerald' },
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < Math.round(rating) 
            ? 'fill-yellow-400 text-yellow-400' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-xl hover:scale-[1.02] bg-card border border-border/50 rounded-xl overflow-hidden">
      <CardContent className="p-5 h-full flex flex-col">
        {/* Status badge for user books */}
        {showStatus && isUserBook && book.status && (
          <div className="mb-3">
            <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium text-white ${statusLabels[book.status].color}`}>
              <div className="w-1.5 h-1.5 rounded-full bg-white/80"></div>
              {statusLabels[book.status].label}
            </div>
          </div>
        )}

        {/* Book cover and info */}
        <div className="flex gap-4 flex-1">
          {/* Cover image */}
          <div className="flex-shrink-0">
            <div className="w-16 h-24 sm:w-20 sm:h-28 rounded-md overflow-hidden bg-muted">
              {thumbnail ? (
                <ImageWithFallback
                  src={thumbnail.replace('zoom=1', 'zoom=2')}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <BookOpen className="h-6 w-6" />
                </div>
              )}
            </div>
          </div>

          {/* Book details */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Title and Author */}
            <div className="flex-1">
              <h3 className="font-semibold text-sm sm:text-base line-clamp-2 mb-1">
                {book.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                por {authors}
              </p>
              
              {/* Rating */}
              {book.averageRating && (
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex">
                    {renderStars(book.averageRating)}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {book.averageRating} ({book.ratingsCount || 0})
                  </span>
                </div>
              )}

              {/* Description */}
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                {truncatedDescription}
              </p>
            </div>

            {/* Additional info */}
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
              {book.publishedDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{book.publishedDate}</span>
                </div>
              )}
              {book.pageCount && (
                <div className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  <span>{book.pageCount}p</span>
                </div>
              )}
            </div>

            {/* Categories */}
            {book.categories && book.categories.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {book.categories.slice(0, 2).map((category, index) => (
                  <Badge key={index} variant="secondary" className="text-xs px-2 py-0.5">
                    {category}
                  </Badge>
                ))}
                {book.categories.length > 2 && (
                  <Badge variant="secondary" className="text-xs px-2 py-0.5">
                    +{book.categories.length - 2}
                  </Badge>
                )}
              </div>
            )}

            {/* Action button */}
            <Button
              onClick={() => onViewDetails(book)}
              variant="outline"
              size="sm"
              className="w-full mt-auto cursor-pointer border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
            >
              Saiba mais
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}