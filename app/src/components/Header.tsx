import React, { useState } from 'react';
import { BookOpen, User, Settings, LogOut, Library, Moon, Sun, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenLogin: () => void;
}

export function Header({ currentPage, onNavigate, onOpenLogin }: HeaderProps) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  const handleProfileClick = () => {
    onNavigate('profile');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => onNavigate('home')}
        >
          <BookOpen className="h-8 w-8 text-primary" />
          <span className="font-semibold text-xl">MinhaLivraria</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {currentPage !== 'home' && (
            <Button
              variant="ghost"
              onClick={() => onNavigate('home')}
            >
              Início
            </Button>
          )}
          {user && currentPage !== 'library' && (
            <Button
              variant="ghost"
              onClick={() => onNavigate('library')}
            >
              <Library className="h-4 w-4 mr-2" />
              Minha Biblioteca
            </Button>
          )}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-accent"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {/* Mobile menu */}
          <div className="md:hidden relative">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            
            {/* Mobile dropdown */}
            {isMobileMenuOpen && (
              <>
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsMobileMenuOpen(false)}
                />
                
                {/* Mobile dropdown content */}
                <div className="absolute right-0 top-full mt-2 w-48 z-50 bg-popover border border-border rounded-lg shadow-lg overflow-hidden">
                  <div className="py-1">
                    {currentPage !== 'home' && (
                      <button 
                        className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                        onClick={() => {
                          onNavigate('home');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        Início
                      </button>
                    )}
                    {user && currentPage !== 'library' && (
                      <button 
                        className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                        onClick={() => {
                          onNavigate('library');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        <Library className="h-4 w-4 mr-2" />
                        Minha Biblioteca
                      </button>
                    )}
                    {user && (
                      <>
                        <div className="border-t border-border my-1"></div>
                        <button 
                          className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                          onClick={() => {
                            onNavigate('profile');
                            setIsMobileMenuOpen(false);
                          }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Perfil
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* User section */}
          {user ? (
            <div className="relative">
              <Button 
                variant="ghost" 
                className={`relative h-8 w-8 rounded-full p-0 ${isDropdownOpen ? 'ring-2 ring-primary' : ''}`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                  <span className="text-xs font-medium">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                {isDropdownOpen && (
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full"></div>
                )}
              </Button>

              {/* Custom dropdown */}
              {isDropdownOpen && (
                <>
                  {/* Backdrop */}
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  
                  {/* Dropdown content */}
                  <div className="absolute right-0 top-full mt-2 w-56 z-50 bg-popover border border-border rounded-lg shadow-lg overflow-hidden">
                    <div className="flex flex-col space-y-1 p-3 border-b border-border">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                    
                    <div className="py-1">
                      {currentPage !== 'library' && (
                        <button 
                          className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                          onClick={() => {
                            onNavigate('library');
                            setIsDropdownOpen(false);
                          }}
                        >
                          <Library className="mr-2 h-4 w-4" />
                          <span>Minha Biblioteca</span>
                        </button>
                      )}
                      
                      {currentPage !== 'profile' && (
                        <button 
                          className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                          onClick={() => {
                            handleProfileClick();
                            setIsDropdownOpen(false);
                          }}
                        >
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Perfil & Configurações</span>
                        </button>
                      )}
                      
                      <div className="border-t border-border my-1"></div>
                      
                      <button 
                        className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground text-destructive"
                        onClick={() => {
                          handleLogout();
                          setIsDropdownOpen(false);
                        }}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Sair</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Button onClick={onOpenLogin} className="hover:scale-105 transition-transform">
              <User className="h-4 w-4 mr-2" />
              Entrar
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}