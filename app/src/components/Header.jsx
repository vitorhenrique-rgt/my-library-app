import { useState, useEffect } from 'react';
import { Search, Library, User, Moon, Sun, Settings, LogOut, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import logoImage from 'figma:asset/d124eb701a8f0c95d0d6be54c8f7d740cb619702.png';

export function Header({ currentPage, onNavigate, onLogin }) {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useUser();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      const target = event.target;
      if (!target.closest('[data-dropdown="user"]')) {
        setUserDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    onNavigate('search');
  };

  return (
    <header className="h-16 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/95 shadow-sm">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img 
              src={logoImage} 
              alt="BibliotecaApp Logo" 
              className="w-10 h-10 object-contain"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">BibliotecaApp</h1>
            <div className="text-xs text-muted-foreground -mt-1">Sua biblioteca digital</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          <Button
            variant={currentPage === 'search' ? 'default' : 'ghost'}
            onClick={() => onNavigate('search')}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <Search className="h-4 w-4" />
            <span>Buscar</span>
          </Button>
          
          {isAuthenticated && (
            <Button
              variant={currentPage === 'library' ? 'default' : 'ghost'}
              onClick={() => onNavigate('library')}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <Library className="h-4 w-4" />
              <span>Minha Biblioteca</span>
            </Button>
          )}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center space-x-2">
          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="cursor-pointer hover:bg-accent transition-colors"
            aria-label="Alternar tema"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
            ) : (
              <Sun className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
            )}
          </Button>

          {/* User section */}
          {isAuthenticated ? (
            <div className="relative" data-dropdown="user">
              <Button
                variant="ghost"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <span className="hidden sm:inline text-sm max-w-24 truncate">
                  {user?.name}
                </span>
                <ChevronDown className={`h-4 w-4 transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />
              </Button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-md shadow-xl z-50 py-1">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium truncate">{user?.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      // Navigate to settings if implemented
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-accent transition-colors cursor-pointer flex items-center space-x-2"
                  >
                    <Settings className="h-4 w-4" />
                    <span>Configurações</span>
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-accent transition-colors cursor-pointer flex items-center space-x-2 text-destructive"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sair</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button
              onClick={onLogin}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Entrar</span>
            </Button>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2 z-40">
          <div className="flex justify-around">
            <Button
              variant={currentPage === 'search' ? 'default' : 'ghost'}
              onClick={() => onNavigate('search')}
              className="flex flex-col items-center space-y-1 cursor-pointer h-auto py-2"
            >
              <Search className="h-4 w-4" />
              <span className="text-xs">Buscar</span>
            </Button>
            
            {isAuthenticated && (
              <Button
                variant={currentPage === 'library' ? 'default' : 'ghost'}
                onClick={() => onNavigate('library')}
                className="flex flex-col items-center space-y-1 cursor-pointer h-auto py-2"
              >
                <Library className="h-4 w-4" />
                <span className="text-xs">Biblioteca</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}