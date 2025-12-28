import blogsData from '@/data/blogs/blogs.json';

export interface BlogAuthor {
  name: string;
  avatar: string;
}

export interface BlogContent {
  type: 'paragraph' | 'heading' | 'list';
  text?: string;
  items?: string[];
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  author: BlogAuthor;
  content: BlogContent[];
  tags: string[];
}

export function getAllBlogs(): Blog[] {
  return blogsData as Blog[];
}

export function getBlogBySlug(slug: string): Blog | undefined {
  return blogsData.find((blog) => blog.slug === slug) as Blog | undefined;
}

export function getRecentBlogs(limit: number = 3): Blog[] {
  return blogsData.slice(0, limit) as Blog[];
}
