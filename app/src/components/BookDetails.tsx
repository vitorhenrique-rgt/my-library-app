import React, { useState } from 'react';
import { X, Star, BookOpen, Calendar, Users, Tag, Edit3, MessageSquare, Heart, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Book, UserBook, ReadingStatus } from '../types/book';
import { useAuth } from '../contexts/AuthContext';
import { useLibrary } from '../contexts/LibraryContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface BookDetailsProps {
  book: Book | UserBook;
  isOpen: boolean;
  onClose: () => void;
}

const statusLabels = {
  want_to_read: 'Quero Ler',
  reading: 'Lendo',
  read: 'Lido'
};

export function BookDetails({ book, isOpen, onClose }: BookDetailsProps) {
  const { user } = useAuth();
  const { 
    addBookToLibrary, 
    updateBookStatus, 
    addBookNotes, 
    addBookReview, 
    getBookReviews, 
    isBookInLibrary,
    getBookFromLibrary 
  } = useLibrary();

  const [notes, setNotes] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [isAddingReview, setIsAddingReview] = useState(false);
  const [newStatus, setNewStatus] = useState<ReadingStatus>('want_to_read');

  const userBook = getBookFromLibrary(book.id);
  const bookReviews = getBookReviews(book.id);
  const isInLibrary = isBookInLibrary(book.id);

  React.useEffect(() => {
    if (userBook) {
      setNotes(userBook.notes || '');
      setNewStatus(userBook.status);
    }
  }, [userBook]);

  const handleAddToLibrary = () => {
    if (!user) {
      toast.error('Você precisa fazer login para adicionar livros à sua biblioteca');
      return;
    }
    addBookToLibrary(book, newStatus);
    toast.success('Livro adicionado à sua biblioteca!');
  };

  const handleStatusChange = (status: ReadingStatus) => {
    setNewStatus(status);
    if (userBook && status !== userBook.status) {
      updateBookStatus(book.id, status);
      toast.success('Status atualizado!');
    }
  };

  const handleSaveNotes = () => {
    if (userBook) {
      addBookNotes(book.id, notes);
      toast.success('Anotações salvas!');
    }
  };

  const handleSubmitReview = () => {
    if (!user) {
      toast.error('Você precisa fazer login para avaliar livros');
      return;
    }
    
    if (rating < 1 || rating > 5) {
      toast.error('A avaliação deve ser entre 1 e 5 estrelas');
      return;
    }

    addBookReview(book.id, rating, review);
    setIsAddingReview(false);
    setReview('');
    setRating(5);
    toast.success('Avaliação enviada!');
  };

  const renderStars = (starRating: number, interactive = false, onStarClick?: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < starRating
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
        } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
        onClick={() => interactive && onStarClick?.(i + 1)}
      />
    ));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="!max-w-[75vw] !w-[75vw] max-h-[95vh] p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Detalhes do Livro</DialogTitle>
        </DialogHeader>
        
        {/* Custom scroll container */}
        <div className="max-h-[95vh] p-8 custom-scrollbar">
          <div className="space-y-8">
            {/* Book Header */}
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-10">
              {/* Book Cover */}
              <div className="flex-shrink-0 mx-auto lg:mx-0">
                <div className="w-48 lg:w-56 xl:w-64 h-72 lg:h-84 xl:h-96 rounded-lg overflow-hidden shadow-lg bg-muted">
                  {book.thumbnail ? (
                    <ImageWithFallback
                      src={book.thumbnail}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <BookOpen className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
              </div>

              {/* Book Info */}
              <div className="flex-1 min-w-0 space-y-4 lg:space-y-6">
                <div>
                  <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-foreground mb-3 lg:mb-4 leading-tight">{book.title}</h1>
                  <p className="text-lg lg:text-xl text-muted-foreground mb-4 lg:mb-6">
                    por {book.authors.join(', ')}
                  </p>

                  {/* Rating */}
                  {book.averageRating && (
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center">
                        {renderStars(book.averageRating)}
                      </div>
                      <span className="text-base text-muted-foreground">
                        {book.averageRating} ({book.ratingsCount} avaliações)
                      </span>
                    </div>
                  )}

                  {/* Categories */}
                  {book.categories && book.categories.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {book.categories.map((category, index) => (
                        <Badge key={index} variant="secondary" className="text-sm py-1 px-3">
                          <Tag className="h-3 w-3 mr-1" />
                          {category}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Book Details */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 text-sm lg:text-base">
                    {book.publishedDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{formatDate(book.publishedDate)}</span>
                      </div>
                    )}
                    {book.pageCount && (
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span>{book.pageCount} páginas</span>
                      </div>
                    )}
                    {book.publisher && (
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{book.publisher}</span>
                      </div>
                    )}
                    {book.language && (
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Idioma:</span>
                        <span>{book.language === 'pt' ? 'Português' : book.language}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Library Actions */}
                <div className="space-y-4 pt-4 lg:pt-6">
                  {user && (
                    <>
                      {!isInLibrary ? (
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                          <Select value={newStatus} onValueChange={(value: ReadingStatus) => setNewStatus(value)}>
                            <SelectTrigger className="w-full sm:w-48">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="want_to_read">Quero Ler</SelectItem>
                              <SelectItem value="reading">Lendo</SelectItem>
                              <SelectItem value="read">Lido</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button onClick={handleAddToLibrary} className="w-full sm:w-auto">
                            Adicionar à Biblioteca
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                          <Select value={newStatus} onValueChange={handleStatusChange}>
                            <SelectTrigger className="w-full sm:w-48">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="want_to_read">Quero Ler</SelectItem>
                              <SelectItem value="reading">Lendo</SelectItem>
                              <SelectItem value="read">Lido</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </>
                  )}

                  {/* External Links */}
                  <div className="flex gap-3">
                    {book.previewLink && (
                      <Button variant="outline" asChild>
                        <a href={book.previewLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Prévia
                        </a>
                      </Button>
                    )}
                    {book.infoLink && (
                      <Button variant="outline" asChild>
                        <a href={book.infoLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Mais Info
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            {book.description && (
              <Card>
                <CardHeader>
                  <CardTitle>Descrição</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{book.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Notes (only if book is in library) */}
            {user && isInLibrary && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit3 className="h-5 w-5" />
                    Minhas Anotações
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Adicione suas anotações sobre este livro..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                  />
                  <Button onClick={handleSaveNotes} variant="outline">
                    Salvar Anotações
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Avaliações ({bookReviews.length})
                  </span>
                  {user && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setIsAddingReview(!isAddingReview)}
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      Avaliar
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add Review Form */}
                {isAddingReview && (
                  <div className="p-4 border border-border rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Sua Avaliação</label>
                      <div className="flex items-center gap-1">
                        {renderStars(rating, true, setRating)}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Comentário (opcional)</label>
                      <Textarea
                        placeholder="Compartilhe sua opinião sobre este livro..."
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        rows={3}
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button onClick={handleSubmitReview}>
                        Enviar Avaliação
                      </Button>
                      <Button variant="outline" onClick={() => setIsAddingReview(false)}>
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}

                {/* Reviews List */}
                <div className="space-y-4">
                  {bookReviews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">
                      Ainda não há avaliações para este livro. Seja o primeiro a avaliar!
                    </p>
                  ) : (
                    bookReviews.map((bookReview) => (
                      <div key={bookReview.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarImage src={bookReview.userAvatar} />
                            <AvatarFallback>
                              {bookReview.userName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{bookReview.userName}</span>
                              <div className="flex items-center">
                                {renderStars(bookReview.rating)}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {formatDate(bookReview.createdAt)}
                            </p>
                            {bookReview.review && (
                              <p className="text-foreground">{bookReview.review}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}