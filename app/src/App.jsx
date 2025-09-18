import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider, useUser } from './contexts/UserContext';
import { Header } from './components/Header';
import { SearchPage } from './pages/SearchPage';
import { LibraryPage } from './pages/LibraryPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { LoginPage } from './pages/LoginPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { isAuthenticated } = useUser();
  const [currentPage, setCurrentPage] = useState('search');
  const [selectedBook, setSelectedBook] = useState(null);
  const [previousPage, setPreviousPage] = useState('search');
  const [searchState, setSearchState] = useState({
    query: '',
    books: [],
    hasSearched: false,
    loading: false
  });

  const handleNavigate = (page) => {
    if (page === 'search' || page === 'library') {
      setCurrentPage(page);
      setSelectedBook(null);
    }
  };

  const handleLogin = () => {
    setCurrentPage('login');
  };

  const handleBackFromLogin = () => {
    setCurrentPage('search');
  };

  const handleViewDetails = (book) => {
    setPreviousPage(currentPage);
    setSelectedBook(book);
    setCurrentPage('book-details');
  };

  const handleBackFromDetails = () => {
    setSelectedBook(null);
    setCurrentPage(previousPage);
  };

  const handleNavigateToLogin = () => {
    setCurrentPage('login');
  };

  // Redirect to login if not authenticated and trying to access library (book-details is now public)
  if (!isAuthenticated && currentPage === 'library') {
    setCurrentPage('login');
  }

  // Show login page if not authenticated and on login page
  if (!isAuthenticated && currentPage === 'login') {
    return <LoginPage onBack={handleBackFromLogin} />;
  }

  // Redirect to search if authenticated and on login page
  if (isAuthenticated && currentPage === 'login') {
    setCurrentPage('search');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/30">
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        onLogin={handleLogin}
      />
      
      <main className="min-h-[calc(100vh-4rem)]">
        {currentPage === 'search' && (
          <SearchPage 
            onViewDetails={handleViewDetails} 
            searchState={searchState}
            onSearchStateChange={setSearchState}
            onNavigateToLogin={handleNavigateToLogin}
          />
        )}
        
        {currentPage === 'library' && (
          <LibraryPage onViewDetails={handleViewDetails} />
        )}
        
        {currentPage === 'book-details' && selectedBook && (
          <BookDetailsPage 
            book={selectedBook} 
            onBack={handleBackFromDetails}
            onNavigateToLogin={handleNavigateToLogin} 
          />
        )}
      </main>
      
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </ThemeProvider>
  );
}