import { createContext, useContext, useState } from 'react';

const UserContext = createContext(undefined);

// Mock data for demonstration
const mockBooks = [
  {
    id: '1',
    title: 'Dom Casmurro',
    authors: ['Machado de Assis'],
    description: 'Uma das obras mais importantes da literatura brasileira, Dom Casmurro narra a história de Bentinho e sua obsessão por Capitu.',
    publishedDate: '1899',
    pageCount: 256,
    categories: ['Literatura Brasileira', 'Clássicos'],
    averageRating: 4.2,
    ratingsCount: 1234,
    imageLinks: {
      thumbnail: 'https://books.google.com/books/content?id=example&printsec=frontcover&img=1&zoom=1'
    },
    publisher: 'Editora Garnier'
  },
  {
    id: '2',
    title: 'O Cortiço',
    authors: ['Aluísio Azevedo'],
    description: 'Romance naturalista que retrata a vida em um cortiço no Rio de Janeiro do século XIX.',
    publishedDate: '1890',
    pageCount: 312,
    categories: ['Literatura Brasileira', 'Naturalismo'],
    averageRating: 3.8,
    ratingsCount: 876,
    imageLinks: {
      thumbnail: 'https://books.google.com/books/content?id=example2&printsec=frontcover&img=1&zoom=1'
    },
    publisher: 'Editora Ática'
  }
];

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [myLibrary, setMyLibrary] = useState([]);

  const login = (email, password) => {
    // Mock authentication
    if (email && password) {
      const newUser = {
        id: '1',
        name: 'João Silva',
        email: email,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setMyLibrary([]);
  };

  const addBookToLibrary = (book, status) => {
    const userBook = {
      ...book,
      status: status,
      dateAdded: new Date().toISOString(),
      userRating: null,
      userReview: null
    };
    
    setMyLibrary(prev => {
      const exists = prev.find(b => b.id === book.id);
      if (exists) {
        return prev.map(b => b.id === book.id ? { ...b, status } : b);
      }
      return [...prev, userBook];
    });
  };

  const updateBookStatus = (bookId, status) => {
    setMyLibrary(prev => 
      prev.map(book => 
        book.id === bookId 
          ? { ...book, status }
          : book
      )
    );
  };

  const rateBook = (bookId, rating, review) => {
    setMyLibrary(prev => 
      prev.map(book => 
        book.id === bookId 
          ? { ...book, userRating: rating, userReview: review }
          : book
      )
    );
  };

  const value = {
    // User state
    user,
    isAuthenticated: !!user,
    
    // Library state
    myLibrary,
    
    // Actions
    login,
    logout,
    addBookToLibrary,
    updateBookStatus,
    rateBook,
    
    // Mock data
    mockBooks
  };

  return (
    <UserContext.Provider value={value}>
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