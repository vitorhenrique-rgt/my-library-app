import React, { useState } from 'react';
import { Toaster } from './components/ui/sonner';
import { Header } from './components/Header';
import { BookSearch } from './components/BookSearch';
import { BookResults } from './components/BookResults';
import { MyLibrary } from './components/MyLibrary';
import { BookDetails } from './components/BookDetails';
import { LoginModal } from './components/LoginModal';
import { UserProfile } from './components/UserProfile';
// import { TestDropdown } from './components/TestDropdown';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LibraryProvider } from './contexts/LibraryContext';
import { Book } from './types/book';

type Page = 'home' | 'library' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isBookDetailsOpen, setIsBookDetailsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page === 'home') {
      setSearchResults([]);
    }
  };

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
    setIsBookDetailsOpen(true);
  };

  const handleSearchResults = (results: Book[]) => {
    setSearchResults(results);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-8">
            <BookSearch 
              onResults={handleSearchResults}
              hasResults={searchResults.length > 0}
            />
            
            {searchResults.length > 0 && (
              <div className="mt-8">
                <BookResults 
                  books={searchResults}
                  onBookClick={handleBookClick}
                />
              </div>
            )}
          </div>
        );
      
      case 'library':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h1 className="text-3xl font-bold text-foreground">
                Minha Biblioteca
              </h1>
              <p className="text-lg text-muted-foreground">
                Gerencie seus livros e acompanhe seu progresso de leitura
              </p>
            </div>
            
            <MyLibrary onBookClick={handleBookClick} />
          </div>
        );
      
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h1 className="text-3xl font-bold text-foreground">
                Meu Perfil
              </h1>
              <p className="text-lg text-muted-foreground">
                Suas informações e estatísticas de leitura
              </p>
            </div>
            
            <UserProfile />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <LibraryProvider>
          <div className="min-h-screen bg-background">
            <Header 
              currentPage={currentPage}
              onNavigate={handleNavigate}
              onOpenLogin={() => setIsLoginModalOpen(true)}
            />
            
            <main className="pt-20 pb-8">
              <div className="container mx-auto px-4">
                {renderCurrentPage()}
              </div>
            </main>

            {/* Modals */}
            <LoginModal 
              isOpen={isLoginModalOpen}
              onClose={() => setIsLoginModalOpen(false)}
            />

            {selectedBook && (
              <BookDetails
                book={selectedBook}
                isOpen={isBookDetailsOpen}
                onClose={() => {
                  setIsBookDetailsOpen(false);
                  setSelectedBook(null);
                }}
              />
            )}

            {/* Toast notifications */}
            <Toaster 
              position="top-right"
              toastOptions={{
                className: 'bg-background border-border text-foreground',
              }}
            />
          </div>
        </LibraryProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}