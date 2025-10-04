import React, { useState } from 'react';
import { User, Mail, Calendar, Settings, Camera, Save, BookOpen, Star, Eye, Clock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useAuth } from '../contexts/AuthContext';
import { useLibrary } from '../contexts/LibraryContext';
import { toast } from 'sonner@2.0.3';

export function UserProfile() {
  const { user } = useAuth();
  const { userBooks } = useLibrary();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Acesso negado
        </h2>
        <p className="text-muted-foreground">
          Você precisa estar logado para ver esta página.
        </p>
      </div>
    );
  }

  const handleSave = () => {
    // Aqui você integraria com seu backend para atualizar os dados do usuário
    toast.success('Perfil atualizado com sucesso!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: user.name,
      email: user.email
    });
    setIsEditing(false);
  };

  const getBooksByStatus = (status: string) => {
    return userBooks.filter(book => book.status === status).length;
  };

  const getTotalPages = () => {
    return userBooks
      .filter(book => book.status === 'read')
      .reduce((total, book) => total + (book.pageCount || 0), 0);
  };

  const getAverageRating = () => {
    const booksWithRating = userBooks.filter(book => book.userRating);
    if (booksWithRating.length === 0) return 0;
    
    const total = booksWithRating.reduce((sum, book) => sum + (book.userRating || 0), 0);
    return (total / booksWithRating.length).toFixed(1);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const stats = {
    total: userBooks.length,
    wantToRead: getBooksByStatus('want_to_read'),
    reading: getBooksByStatus('reading'),
    read: getBooksByStatus('read'),
    totalPages: getTotalPages(),
    averageRating: getAverageRating()
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Header */}
      <Card className="border-border">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="text-2xl">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                variant="outline"
                className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                onClick={() => toast.info('Funcionalidade de upload de avatar será implementada')}
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>

            {/* User Info */}
            <div className="flex-1 space-y-4">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome</Label>
                      <Input
                        id="name"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="bg-input-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="bg-input-background"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSave} size="sm">
                      <Save className="h-4 w-4 mr-2" />
                      Salvar
                    </Button>
                    <Button onClick={handleCancel} variant="outline" size="sm">
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h1 className="text-2xl font-semibold text-foreground">{user.name}</h1>
                      <p className="text-muted-foreground flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {user.email}
                      </p>
                    </div>
                    <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                      <Settings className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Membro desde {formatDate(user.createdAt)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reading Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-primary/10 rounded-full">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total de Livros</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-blue-500/10 rounded-full">
              <Eye className="h-6 w-6 text-blue-500" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{stats.wantToRead}</p>
            <p className="text-xs text-muted-foreground">Quero Ler</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-orange-500/10 rounded-full">
              <Clock className="h-6 w-6 text-orange-500" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{stats.reading}</p>
            <p className="text-xs text-muted-foreground">Lendo</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-green-500/10 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{stats.read}</p>
            <p className="text-xs text-muted-foreground">Lidos</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-purple-500/10 rounded-full">
              <BookOpen className="h-6 w-6 text-purple-500" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{stats.totalPages.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Páginas Lidas</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-yellow-500/10 rounded-full">
              <Star className="h-6 w-6 text-yellow-500" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{stats.averageRating}</p>
            <p className="text-xs text-muted-foreground">Avaliação Média</p>
          </CardContent>
        </Card>
      </div>

      {/* Reading Progress */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Progresso de Leitura</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Progress bars */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Livros Lidos</span>
                <span className="text-sm text-muted-foreground">
                  {stats.read} de {stats.total}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${stats.total > 0 ? (stats.read / stats.total) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Lendo Atualmente</span>
                <span className="text-sm text-muted-foreground">
                  {stats.reading} livros
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all"
                  style={{ width: `${stats.total > 0 ? (stats.reading / stats.total) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
        </CardHeader>
        <CardContent>
          {userBooks.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">
              Nenhuma atividade recente. Comece adicionando livros à sua biblioteca!
            </p>
          ) : (
            <div className="space-y-3">
              {userBooks.slice(0, 5).map((book) => (
                <div key={book.id} className="flex items-center gap-3">
                  <div className="w-10 h-14 rounded bg-muted flex-shrink-0">
                    {book.thumbnail && (
                      <img 
                        src={book.thumbnail} 
                        alt={book.title}
                        className="w-full h-full object-cover rounded"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{book.title}</p>
                    <p className="text-sm text-muted-foreground">{book.authors.join(', ')}</p>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={
                      book.status === 'read' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                      book.status === 'reading' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' :
                      'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                    }
                  >
                    {book.status === 'read' ? 'Lido' : 
                     book.status === 'reading' ? 'Lendo' : 'Quero Ler'}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}