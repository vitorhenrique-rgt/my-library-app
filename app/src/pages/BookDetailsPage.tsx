import { useState, useEffect } from 'react';
import { ArrowLeft, Star, BookOpen, Calendar, User, Building, Tag, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Textarea } from '../components/ui/textarea';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Book, UserBook, useUser } from '../contexts/UserContext';
import { toast } from "sonner@2.0.3";

interface BookDetailsPageProps {
  book: Book | UserBook;
  onBack: () => void;
  onNavigateToLogin?: () => void;
}

export function BookDetailsPage({ book, onBack, onNavigateToLogin }: BookDetailsPageProps) {
  const { addBookToLibrary, updateBookStatus, rateBook, myLibrary, isAuthenticated } = useUser();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [addDropdownOpen, setAddDropdownOpen] = useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);

  const isUserBook = 'status' in book;
  const userBook = isUserBook ? (book as UserBook) : null;
  const isInLibrary = myLibrary.some(b => b.id === book.id);
  const libraryBook = myLibrary.find(b => b.id === book.id) as UserBook | undefined;

  const thumbnail = book.imageLinks?.thumbnail || book.imageLinks?.smallThumbnail;
  const authors = book.authors?.join(', ') || 'Autor desconhecido';

  const handleAddToLibrary = (status: UserBook['status']) => {
    addBookToLibrary(book, status);
    setAddDropdownOpen(false);
    
    const statusLabelsToast = {
      'reading': 'Lendo',
      'want-to-read': 'Quero Ler',
      'read': 'Já Li',
    };
    
    toast.success(`📚 "${book.title}" adicionado como "${statusLabelsToast[status]}"!`, {
      description: 'O livro foi adicionado à sua biblioteca.',
      duration: 4000,
    });
  };

  const handleUpdateStatus = (status: UserBook['status']) => {
    updateBookStatus(book.id, status);
    setStatusDropdownOpen(false);
    
    const statusLabelsToast = {
      'reading': 'Lendo',
      'want-to-read': 'Quero Ler',
      'read': 'Já Li',
    };
    
    toast.success(`📝 Status alterado para "${statusLabelsToast[status]}"!`, {
      description: `"${book.title}" foi atualizado na sua biblioteca.`,
      duration: 4000,
    });
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      
      // Check if click is outside dropdown areas
      if (!target.closest('[data-dropdown="add"]')) {
        setAddDropdownOpen(false);
      }
      if (!target.closest('[data-dropdown="status"]')) {
        setStatusDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleRating = () => {
    if (rating > 0) {
      rateBook(book.id, rating, review || undefined);
      setShowReviewForm(false);
      setRating(0);
      setReview('');
    }
  };

  const statusLabels = {
    'reading': { label: 'Lendo', color: 'bg-blue-500' },
    'want-to-read': { label: 'Quero Ler', color: 'bg-yellow-500' },
    'read': { label: 'Já Li', color: 'bg-green-500' },
  };

  // Get current status for display
  const currentStatus = libraryBook?.status || userBook?.status;

  // Mock user reviews for demonstration
  const mockReviews = [
    {
      id: '1',
      user: 'João Silva',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=joao',
      rating: 5,
      review: 'Livro excepcional! Uma leitura obrigatória para todos.',
      date: '2024-01-15',
    },
    {
      id: '2',
      user: 'Maria Santos',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
      rating: 4,
      review: 'Muito bom, embora algumas partes fossem um pouco lentas. Recomendo!',
      date: '2024-01-10',
    },
    {
      id: '3',
      user: 'Pedro Costa',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro',
      rating: 4,
      review: 'Uma narrativa envolvente com personagens bem desenvolvidos.',
      date: '2024-01-08',
    },
  ];

  const renderStars = (currentRating: number, interactive = false, onStarClick?: (star: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < currentRating 
            ? 'fill-yellow-400 text-yellow-400' 
            : 'text-gray-300'
        } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
        onClick={interactive && onStarClick ? () => onStarClick(i + 1) : undefined}
      />
    ));
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        onClick={onBack}
        className="mb-4 hover:bg-muted transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Voltar
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Book Cover and Actions */}
        <div className="lg:col-span-1 space-y-6 overflow-visible">
          <Card className="overflow-visible">
            <CardContent className="p-6 overflow-visible">
              <div className="aspect-[2/3] w-full max-w-sm mx-auto mb-6">
                {thumbnail ? (
                  <ImageWithFallback
                    src={thumbnail.replace('zoom=1', 'zoom=2')}
                    alt={book.title}
                    className="w-full h-full object-cover rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-muted-foreground">Sem capa disponível</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 overflow-visible">
                {!isInLibrary ? (
                  <div className="relative w-full overflow-visible" data-dropdown="add">
                    <Button 
                      className="w-full flex items-center justify-center gap-2 cursor-pointer" 
                      size="lg"
                      onClick={() => {
                        if (!isAuthenticated) {
                          // Redirect to login if not authenticated
                          if (onNavigateToLogin) {
                            onNavigateToLogin();
                          }
                          return;
                        }
                        setAddDropdownOpen(!addDropdownOpen);
                      }}
                    >
                      Adicionar à Biblioteca
                      {isAuthenticated && <ChevronDown className={`h-4 w-4 transition-transform ${addDropdownOpen ? 'rotate-180' : ''}`} />}
                    </Button>
                    
                    {isAuthenticated && addDropdownOpen && (
                      <div className="absolute left-0 top-full mt-1 w-full bg-popover border border-border rounded-md shadow-xl z-[9999] py-1">
                        <button
                          onClick={() => handleAddToLibrary('want-to-read')}
                          className="w-full px-4 py-3 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            Quero Ler
                          </div>
                        </button>
                        <button
                          onClick={() => handleAddToLibrary('reading')}
                          className="w-full px-4 py-3 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            Lendo
                          </div>
                        </button>
                        <button
                          onClick={() => handleAddToLibrary('read')}
                          className="w-full px-4 py-3 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            Já Li
                          </div>
                        </button>
                      </div>
                    )}
                  </div>
                ) : currentStatus ? (
                  <div className="relative w-full overflow-visible" data-dropdown="status">
                    <Button 
                      className={`w-full flex items-center justify-center gap-2 cursor-pointer text-white border-none hover:opacity-90 transition-opacity ${statusLabels[currentStatus].color}`}
                      size="lg"
                      onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                    >
                      {statusLabels[currentStatus].label}
                      <ChevronDown className={`h-4 w-4 transition-transform ${statusDropdownOpen ? 'rotate-180' : ''}`} />
                    </Button>
                    
                    {statusDropdownOpen && (
                      <div className="absolute left-0 top-full mt-1 w-full bg-popover border border-border rounded-md shadow-xl z-[9999] py-1">
                        <button
                          onClick={() => handleUpdateStatus('want-to-read')}
                          className={`w-full px-4 py-3 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer ${currentStatus === 'want-to-read' ? 'bg-accent' : ''}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            Quero Ler
                          </div>
                        </button>
                        <button
                          onClick={() => handleUpdateStatus('reading')}
                          className={`w-full px-4 py-3 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer ${currentStatus === 'reading' ? 'bg-accent' : ''}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            Lendo
                          </div>
                        </button>
                        <button
                          onClick={() => handleUpdateStatus('read')}
                          className={`w-full px-4 py-3 text-left text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer ${currentStatus === 'read' ? 'bg-accent' : ''}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            Já Li
                          </div>
                        </button>
                      </div>
                    )}
                  </div>
                ) : null}

                {isAuthenticated && isInLibrary && (
                  <Button 
                    variant="outline" 
                    className="w-full cursor-pointer" 
                    onClick={() => setShowReviewForm(!showReviewForm)}
                  >
                    <Star className="h-4 w-4 mr-2" />
                    Avaliar Livro
                  </Button>
                )}
              </div>

              {/* User Rating Form */}
              {showReviewForm && (
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle className="text-sm">Sua Avaliação</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-center space-x-1">
                      {renderStars(rating, true, setRating)}
                    </div>
                    <Textarea
                      placeholder="Escreva sua resenha (opcional)..."
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleRating} size="sm" disabled={rating === 0}>
                        Salvar
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setShowReviewForm(false);
                          setRating(0);
                          setReview('');
                        }}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Book Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title and Author */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold leading-tight">{book.title}</h1>
            <p className="text-xl text-muted-foreground">por {authors}</p>
            
            {/* Rating */}
            {book.averageRating && (
              <div className="flex items-center gap-2">
                <div className="flex">
                  {renderStars(Math.round(book.averageRating))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {book.averageRating} ({book.ratingsCount || 0} avaliações)
                </span>
              </div>
            )}

            {/* User's rating if they have one */}
            {((isUserBook && userBook?.userRating) || (libraryBook?.userRating)) && (
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">Sua avaliação:</span>
                <div className="flex">
                  {renderStars((isUserBook && userBook?.userRating) || libraryBook?.userRating || 0)}
                </div>
                <span className="text-sm">({(isUserBook && userBook?.userRating) || libraryBook?.userRating})</span>
              </div>
            )}
          </div>

          {/* Book Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Informações do Livro
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {book.publishedDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      <span className="font-medium">Publicado:</span> {book.publishedDate}
                    </span>
                  </div>
                )}
                
                {book.pageCount && (
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      <span className="font-medium">Páginas:</span> {book.pageCount}
                    </span>
                  </div>
                )}
                
                {book.publisher && (
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      <span className="font-medium">Editora:</span> {book.publisher}
                    </span>
                  </div>
                )}
                
                {book.categories && book.categories.length > 0 && (
                  <div className="sm:col-span-2">
                    <div className="flex items-start gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex flex-wrap gap-2">
                        <span className="text-sm font-medium">Categorias:</span>
                        {book.categories.map((category, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          {book.description && (
            <Card>
              <CardHeader>
                <CardTitle>Sinopse</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {book.description}
                </p>
              </CardContent>
            </Card>
          )}

          {/* User's Review */}
          {((isUserBook && userBook?.userReview) || (libraryBook?.userReview)) && (
            <Card>
              <CardHeader>
                <CardTitle>Sua Resenha</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{(isUserBook && userBook?.userReview) || libraryBook?.userReview}</p>
              </CardContent>
            </Card>
          )}

          {/* User Reviews */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Avaliações dos Usuários
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {mockReviews.map((review) => (
                <div key={review.id} className="space-y-2">
                  <div className="flex items-start gap-3">
                    <ImageWithFallback
                      src={review.avatar}
                      alt={review.user}
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{review.user}</span>
                        <div className="flex">
                          {renderStars(review.rating)}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(review.date).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed">{review.review}</p>
                    </div>
                  </div>
                  {review.id !== mockReviews[mockReviews.length - 1].id && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}