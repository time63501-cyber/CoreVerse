// FIX: Replaced the incorrect content of this file with proper type definitions for the entire application. This resolves all type-related import errors.

/**
 * The preview version of a post, used for cards and lists.
 */
export interface PostPreview {
  id: number;
  title: string;
  author: string;
  authorAvatar: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  readTime: number;
}

/**
 * The full post, including markdown content.
 */
export interface Post extends PostPreview {
  content: string;
}

/**
 * A comment on a post.
 */
export interface Comment {
  id: string;
  postId: number;
  author: string;
  text: string;
  date: string;
}

/**
 * A single news highlight for a given day.
 */
export interface NewsHighlight {
  title: string;
  description: string;
  link: string;
  linkText: string;
  readTime: number;
}

/**
 * The collection of news highlights for a specific day.
 */
export interface NewsDay {
  date: string;
  highlights: NewsHighlight[];
}