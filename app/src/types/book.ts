export interface Book {
  id: string;
  title: string;
  authors: string[];
  description?: string;
  thumbnail?: string;
  pageCount?: number;
  publishedDate?: string;
  publisher?: string;
  categories?: string[];
  averageRating?: number;
  ratingsCount?: number;
  isbn?: string;
  language?: string;
  previewLink?: string;
  infoLink?: string;
}

export interface UserBook extends Book {
  status: 'want_to_read' | 'reading' | 'read';
  addedDate: string;
  notes?: string;
  userRating?: number;
  progress?: number;
}

export interface BookReview {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  review?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export type ReadingStatus = 'want_to_read' | 'reading' | 'read';