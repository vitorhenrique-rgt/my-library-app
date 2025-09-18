import { useState, useRef, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MoreVertical, Star, Eye } from 'lucide-react';
import { Book, UserBook, useUser } from '../contexts/UserContext';

interface BookCardProps {
  book: Book | UserBook;
  onViewDetails: (book: Book | UserBook) => void;
  onAddToLibrary?: (book: Book, status: UserBook['status']) => void;
  onUpdateStatus?: (bookId: string, status: UserBook['status']) => void;
  onRemoveFromLibrary?: (bookId: string) => void;
  onNavigateToLogin?: () => void;
  showLibraryActions?: boolean;
}

const statusLabels = {
  'reading': { label: 'Lendo', color: 'bg-blue-500' },
  'want-to-read': { label: 'Quero Ler', color: 'bg-yellow-500' },
  'read': { label: 'Já Li', color: 'bg-green-500' },
};

export function BookCard({ 
  book, 
  onViewDetails, 
  onAddToLibrary, 
  onUpdateStatus, 
  onRemoveFromLibrary,
  onNavigateToLogin,
  showLibraryActions = false 
}: BookCardProps) {
  const { myLibrary } = useUser();
  const isUserBook = 'status' in book;
  const userBook = book as UserBook;
  const [libraryDropdownOpen, setLibraryDropdownOpen] = useState(false);
  const libraryDropdownRef = useRef<HTMLDivElement>(null);
  
  // Check if book is already in user's library
  const isBookInLibrary = myLibrary.some(libBook => libBook.id === book.id);

  const thumbnail = book.imageLinks?.thumbnail || book.imageLinks?.smallThumbnail;
  const authors = book.authors?.join(', ') || 'Autor desconhecido';
  const description = book.description 
    ? book.description.length > 150 
      ? book.description.substring(0, 150) + '...'
      : book.description
    : 'Sem descrição disponível';

  const handleAddToLibrary = () => {
    // Check if user is authenticated by looking at myLibrary length or onAddToLibrary presence
    if (!onAddToLibrary && onNavigateToLogin) {
      // User is not authenticated, redirect to login
      onNavigateToLogin();
      return;
    }
    
    if (onAddToLibrary) {
      onAddToLibrary(book, 'want-to-read');
    }
  };

  const handleUpdateStatus = (status: UserBook['status']) => {
    if (onUpdateStatus) {
      onUpdateStatus(book.id, status);
    }
    setLibraryDropdownOpen(false);
  };

  const handleRemove = () => {
    if (onRemoveFromLibrary) {
      onRemoveFromLibrary(book.id);
    }
    setLibraryDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (libraryDropdownRef.current && !libraryDropdownRef.current.contains(event.target as Node)) {
        setLibraryDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <Card className="group h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="aspect-[2/3] w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
            {thumbnail ? (
              <ImageWithFallback
                src={thumbnail}
                alt={book.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted">
                <span className="text-xs text-muted-foreground">Sem capa</span>
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <CardTitle className="line-clamp-2 text-base leading-tight">
                {book.title}
              </CardTitle>
              
              {showLibraryActions && (
                <div className="relative" ref={libraryDropdownRef}>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 cursor-pointer"
                    onClick={() => setLibraryDropdownOpen(!libraryDropdownOpen)}
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                  
                  {libraryDropdownOpen && (
                    <div className="absolute right-0 top-full mt-1 w-32 bg-popover border border-border rounded-md shadow-lg z-50 py-1">
                      <button
                        onClick={() => handleUpdateStatus('reading')}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                      >
                        Lendo
                      </button>
                      <button
                        onClick={() => handleUpdateStatus('want-to-read')}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                      >
                        Quero Ler
                      </button>
                      <button
                        onClick={() => handleUpdateStatus('read')}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                      >
                        Já Li
                      </button>
                      <div className="h-px bg-border my-1" />
                      <button
                        onClick={handleRemove}
                        className="w-full px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10 hover:text-destructive transition-colors cursor-pointer"
                      >
                        Remover
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <p className="text-sm text-muted-foreground mt-1">{authors}</p>
            
            {/* Status Badge for library books */}
            {isUserBook && (
              <div className="flex items-center gap-2 mt-2">
                <Badge 
                  className={`text-xs px-2 py-1 text-white ${statusLabels[userBook.status].color}`}
                >
                  {statusLabels[userBook.status].label}
                </Badge>
                {userBook.userRating && (
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-muted-foreground">{userBook.userRating}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 flex-1 flex flex-col">
        {/* Description with minimum height to maintain layout consistency */}
        <div className="min-h-[4.5rem] flex-1">
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {description}
          </p>
        </div>
        
        {/* Rating and other info */}
        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
          {book.averageRating && (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{book.averageRating}</span>
              {book.ratingsCount && (
                <span>({book.ratingsCount})</span>
              )}
            </div>
          )}
          {book.pageCount && (
            <span>{book.pageCount} páginas</span>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex gap-2 mt-auto">
        <Button 
          onClick={() => onViewDetails(book)}
          variant="outline" 
          size="sm"
          className="flex-1 cursor-pointer"
        >
          <Eye className="h-4 w-4 mr-2" />
          Detalhes
        </Button>
        
        {!isUserBook && onAddToLibrary && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex-1">
                  <Button 
                    onClick={handleAddToLibrary}
                    size="sm" 
                    className={`w-full ${!isBookInLibrary ? 'cursor-pointer' : ''}`}
                    disabled={isBookInLibrary}
                  >
                    {isBookInLibrary ? 'Adicionado' : 'Adicionar'}
                  </Button>
                </div>
              </TooltipTrigger>
              {isBookInLibrary && (
                <TooltipContent>
                  <p>Este livro já está na sua biblioteca</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        )}
      </CardFooter>
    </Card>
  );
}