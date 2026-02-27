export interface PayloadImageSize {
  url?: string;
  width?: number;
  height?: number;
}

export interface PayloadImage {
  url?: string;
  altText?: string;
  sizes?: {
    card?: PayloadImageSize;
    avatar?: PayloadImageSize;
  };
}

export interface PayloadAuthor {
  name?: string;
  photo?: PayloadImage & { sizes?: { avatar?: PayloadImageSize } };
}

export interface PayloadEvent {
  startTime: any;
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  eventDate: string;
  location: string;
  category: string;
  featuredImage?: PayloadImage;
}

export interface PayloadBlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedDate: string;
  category: string;
  featuredImage?: PayloadImage;
  author?: PayloadAuthor;
}

export interface PayloadListResponse<T> {
  docs: T[];
  totalDocs: number;
  limit: number;
  page: number;
  totalPages: number;
}