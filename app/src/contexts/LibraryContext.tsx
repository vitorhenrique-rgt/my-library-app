import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserBook, Book, BookReview, ReadingStatus } from '../types/book';

interface LibraryContextType {
  userBooks: UserBook[];
  reviews: BookReview[];
  addBookToLibrary: (book: Book, status: ReadingStatus) => void;
  updateBookStatus: (bookId: string, status: ReadingStatus) => void;
  removeBookFromLibrary: (bookId: string) => void;
  addBookNotes: (bookId: string, notes: string) => void;
  addBookRating: (bookId: string, rating: number) => void;
  addBookReview: (bookId: string, rating: number, review?: string) => void;
  getBookReviews: (bookId: string) => BookReview[];
  isBookInLibrary: (bookId: string) => boolean;
  getBookFromLibrary: (bookId: string) => UserBook | undefined;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

// Mock reviews data
const mockReviews: BookReview[] = [
  {
    id: '1',
    bookId: 'mock-book-1',
    userId: '2',
    userName: 'Maria Santos',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b29c?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Livro incrível! Uma leitura obrigatória para quem gosta de ficção científica.',
    createdAt: '2024-01-20'
  },
  {
    id: '2',
    bookId: 'mock-book-1',
    userId: '3',
    userName: 'Carlos Lima',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    review: 'Muito bom, embora algumas partes sejam um pouco lentas.',
    createdAt: '2024-01-18'
  }
];

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  const [reviews, setReviews] = useState<BookReview[]>(mockReviews);

  // Carregar biblioteca do localStorage
  useEffect(() => {
    const savedLibrary = localStorage.getItem('user-library');
    if (savedLibrary) {
      setUserBooks(JSON.parse(savedLibrary));
    }
  }, []);

  // Salvar biblioteca no localStorage
  useEffect(() => {
    localStorage.setItem('user-library', JSON.stringify(userBooks));
  }, [userBooks]);

  const addBookToLibrary = (book: Book, status: ReadingStatus) => {
    const userBook: UserBook = {
      ...book,
      status,
      addedDate: new Date().toISOString(),
      progress: 0
    };

    setUserBooks(prev => {
      const exists = prev.find(b => b.id === book.id);
      if (exists) {
        return prev.map(b => b.id === book.id ? { ...b, status } : b);
      }
      return [...prev, userBook];
    });
  };

  const updateBookStatus = (bookId: string, status: ReadingStatus) => {
    setUserBooks(prev => 
      prev.map(book => 
        book.id === bookId ? { ...book, status } : book
      )
    );
  };

  const removeBookFromLibrary = (bookId: string) => {
    setUserBooks(prev => prev.filter(book => book.id !== bookId));
  };

  const addBookNotes = (bookId: string, notes: string) => {
    setUserBooks(prev => 
      prev.map(book => 
        book.id === bookId ? { ...book, notes } : book
      )
    );
  };

  const addBookRating = (bookId: string, rating: number) => {
    setUserBooks(prev => 
      prev.map(book => 
        book.id === bookId ? { ...book, userRating: rating } : book
      )
    );
  };

  const addBookReview = (bookId: string, rating: number, review?: string) => {
    // Aqui você integraria com seu backend
    const newReview: BookReview = {
      id: Date.now().toString(),
      bookId,
      userId: '1', // ID do usuário atual
      userName: 'João Silva', // Nome do usuário atual
      rating,
      review,
      createdAt: new Date().toISOString()
    };

    setReviews(prev => [...prev, newReview]);
    
    // Também adicionar a avaliação pessoal do usuário
    addBookRating(bookId, rating);
  };

  const getBookReviews = (bookId: string) => {
    return reviews.filter(review => review.bookId === bookId);
  };

  const isBookInLibrary = (bookId: string) => {
    return userBooks.some(book => book.id === bookId);
  };

  const getBookFromLibrary = (bookId: string) => {
    return userBooks.find(book => book.id === bookId);
  };

  return (
    <LibraryContext.Provider value={{
      userBooks,
      reviews,
      addBookToLibrary,
      updateBookStatus,
      removeBookFromLibrary,
      addBookNotes,
      addBookRating,
      addBookReview,
      getBookReviews,
      isBookInLibrary,
      getBookFromLibrary
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary deve ser usado dentro de um LibraryProvider');
  }
  return context;
}