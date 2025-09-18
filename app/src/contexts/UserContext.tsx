import { createContext, useContext, useState, useEffect } from 'react';

export interface Book {
  id: string;
  title: string;
  authors?: string[];
  description?: string;
  imageLinks?: {
    thumbnail?: string;
    smallThumbnail?: string;
  };
  publishedDate?: string;
  pageCount?: number;
  categories?: string[];
  averageRating?: number;
  ratingsCount?: number;
  publisher?: string;
}

export interface UserBook extends Book {
  status: 'reading' | 'want-to-read' | 'read';
  dateAdded: Date;
  userRating?: number;
  userReview?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  provider: 'email' | 'google';
}

interface UserContextType {
  isAuthenticated: boolean;
  user: User | null;
  myLibrary: UserBook[];
  login: (userData: User) => void;
  logout: () => void;
  addBookToLibrary: (book: Book, status: UserBook['status']) => void;
  updateBookStatus: (bookId: string, status: UserBook['status']) => void;
  removeBookFromLibrary: (bookId: string) => void;
  rateBook: (bookId: string, rating: number, review?: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? true : false;
  });
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [myLibrary, setMyLibrary] = useState<UserBook[]>(() => {
    const saved = localStorage.getItem('myLibrary');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert dateAdded string back to Date object
        return parsed.map((book: any) => ({
          ...book,
          dateAdded: new Date(book.dateAdded)
        }));
      } catch (error) {
        console.error('Error parsing myLibrary from localStorage:', error);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('myLibrary', JSON.stringify(myLibrary));
  }, [myLibrary]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = (userData: User) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const addBookToLibrary = (book: Book, status: UserBook['status']) => {
    const userBook: UserBook = {
      ...book,
      status,
      dateAdded: new Date(),
    };
    
    setMyLibrary(prev => [...prev.filter(b => b.id !== book.id), userBook]);
  };

  const updateBookStatus = (bookId: string, status: UserBook['status']) => {
    setMyLibrary(prev => 
      prev.map(book => 
        book.id === bookId ? { ...book, status } : book
      )
    );
  };

  const removeBookFromLibrary = (bookId: string) => {
    setMyLibrary(prev => prev.filter(book => book.id !== bookId));
  };

  const rateBook = (bookId: string, rating: number, review?: string) => {
    setMyLibrary(prev => 
      prev.map(book => 
        book.id === bookId 
          ? { ...book, userRating: rating, userReview: review }
          : book
      )
    );
  };

  return (
    <UserContext.Provider value={{
      isAuthenticated,
      user,
      myLibrary,
      login,
      logout,
      addBookToLibrary,
      updateBookStatus,
      removeBookFromLibrary,
      rateBook,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}