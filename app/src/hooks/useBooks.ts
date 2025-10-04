import { useState, useEffect } from 'react';
import { Book } from '../types/book';

// Mock data simulando resposta da Google Books API
const mockBooks: Book[] = [
  {
    id: 'mock-book-1',
    title: 'O Hobbit',
    authors: ['J.R.R. Tolkien'],
    description: 'Uma aventura épica sobre um hobbit que embarca em uma jornada inesperada. Bilbo Bolseiro vive confortavelmente em sua toca no subúrbio até que o mago Gandalf e treze anões aparecem em sua porta...',
    thumbnail: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=450&fit=crop',
    pageCount: 310,
    publishedDate: '1937-09-21',
    publisher: 'Allen & Unwin',
    categories: ['Fantasy', 'Adventure'],
    averageRating: 4.7,
    ratingsCount: 2150,
    language: 'pt'
  },
  {
    id: 'mock-book-2',
    title: 'Dom Casmurro',
    authors: ['Machado de Assis'],
    description: 'Uma das obras mais importantes da literatura brasileira, que narra a história de Bentinho e sua obsessão por Capitu. Um romance que explora os ciúmes e a incerteza...',
    thumbnail: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=450&fit=crop',
    pageCount: 208,
    publishedDate: '1899-01-01',
    publisher: 'H. Garnier',
    categories: ['Brazilian Literature', 'Classic'],
    averageRating: 4.3,
    ratingsCount: 890,
    language: 'pt'
  },
  {
    id: 'mock-book-3',
    title: 'O Alquimista',
    authors: ['Paulo Coelho'],
    description: 'A história de Santiago, um jovem pastor que viaja do sul da Espanha até o Egito em busca de um tesouro. Uma jornada de autodescoberta e realização pessoal...',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=450&fit=crop',
    pageCount: 163,
    publishedDate: '1988-01-01',
    publisher: 'Rocco',
    categories: ['Philosophy', 'Spirituality'],
    averageRating: 4.1,
    ratingsCount: 1520,
    language: 'pt'
  },
  {
    id: 'mock-book-4',
    title: 'Sapiens',
    authors: ['Yuval Noah Harari'],
    description: 'Uma breve história da humanidade que explora como nossa espécie conseguiu dominar o planeta. Harari examina as revoluções cognitiva, agrícola e científica...',
    thumbnail: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=450&fit=crop',
    pageCount: 443,
    publishedDate: '2011-01-01',
    publisher: 'Harper',
    categories: ['History', 'Anthropology'],
    averageRating: 4.5,
    ratingsCount: 3200,
    language: 'pt'
  },
  {
    id: 'mock-book-5',
    title: '1984',
    authors: ['George Orwell'],
    description: 'Um romance distópico que retrata uma sociedade totalitária onde o governo controla todos os aspectos da vida. A história de Winston Smith e sua luta contra o sistema...',
    thumbnail: 'https://images.unsplash.com/photo-1550399504-8fcfb9ccea9a?w=300&h=450&fit=crop',
    pageCount: 328,
    publishedDate: '1949-06-08',
    publisher: 'Secker & Warburg',
    categories: ['Dystopian Fiction', 'Political'],
    averageRating: 4.6,
    ratingsCount: 4500,
    language: 'pt'
  },
  {
    id: 'mock-book-6',
    title: 'O Pequeno Príncipe',
    authors: ['Antoine de Saint-Exupéry'],
    description: 'Uma fábula poética que conta a história de um jovem príncipe que viaja de planeta em planeta. Uma reflexão sobre a natureza humana, amor e amizade...',
    thumbnail: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=450&fit=crop',
    pageCount: 96,
    publishedDate: '1943-04-06',
    publisher: 'Reynal & Hitchcock',
    categories: ['Fable', 'Children'],
    averageRating: 4.4,
    ratingsCount: 2800,
    language: 'pt'
  }
];

const popularSubjects = [
  'Romance', 'Ficção Científica', 'Fantasia', 'Mistério', 'História', 
  'Biografia', 'Autoajuda', 'Negócios', 'Filosofia', 'Ciência'
];

const popularAuthors = [
  'Machado de Assis', 'J.K. Rowling', 'Stephen King', 'Agatha Christie',
  'Paulo Coelho', 'Yuval Noah Harari', 'George Orwell', 'Clarice Lispector'
];

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchBooks = async (query: string): Promise<Book[]> => {
    if (!query.trim()) {
      setBooks([]);
      return [];
    }

    setLoading(true);
    setError(null);

    try {
      // Simular delay da API
      await new Promise(resolve => setTimeout(resolve, 800));

      // Filtrar livros mock baseado na query
      const filteredBooks = mockBooks.filter(book => 
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.authors.some(author => author.toLowerCase().includes(query.toLowerCase())) ||
        book.categories?.some(category => category.toLowerCase().includes(query.toLowerCase()))
      );

      setBooks(filteredBooks);
      return filteredBooks;
    } catch (err) {
      setError('Erro ao buscar livros');
      setBooks([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getBooksBySubject = async (subject: string): Promise<Book[]> => {
    setLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 600));

      const filteredBooks = mockBooks.filter(book => 
        book.categories?.some(category => 
          category.toLowerCase().includes(subject.toLowerCase())
        )
      );

      setBooks(filteredBooks);
      return filteredBooks;
    } catch (err) {
      setError('Erro ao buscar livros por assunto');
      setBooks([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getBooksByAuthor = async (author: string): Promise<Book[]> => {
    setLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 600));

      const filteredBooks = mockBooks.filter(book => 
        book.authors.some(bookAuthor => 
          bookAuthor.toLowerCase().includes(author.toLowerCase())
        )
      );

      setBooks(filteredBooks);
      return filteredBooks;
    } catch (err) {
      setError('Erro ao buscar livros por autor');
      setBooks([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getBookById = async (id: string): Promise<Book | null> => {
    try {
      const book = mockBooks.find(book => book.id === id);
      return book || null;
    } catch (err) {
      return null;
    }
  };

  const getFeaturedBooks = (): Book[] => {
    return mockBooks.slice(0, 3);
  };

  return {
    books,
    loading,
    error,
    searchBooks,
    getBooksBySubject,
    getBooksByAuthor,
    getBookById,
    getFeaturedBooks,
    popularSubjects,
    popularAuthors,
    clearBooks: () => setBooks([])
  };
}