import MarkdownIt from 'markdown-it';

// Initialize markdown parser
const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
});

// Types for blog posts
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  publishedDate: string;
  author?: {
    name: string;
    avatar?: string;
  };
  tags?: string[];
  readingTime?: number;
}

// Strapi API configuration
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

// Empty array - posts will come from Strapi CMS
const PLACEHOLDER_POSTS: BlogPost[] = [];

// Strapi API functions
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/posts?populate=*&sort=publishedAt:desc`, {
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }

    const data = await response.json();
    
    return data.data.map((post: any) => ({
      id: post.id.toString(),
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: formatContentToHtml(post.content || ''),
      featuredImage: post.featuredImage?.url 
        ? `${STRAPI_URL}${post.featuredImage.url}?v=${encodeURIComponent(post.updatedAt)}`
        : undefined,
      publishedDate: post.publishedAt,
      author: {
        name: post.author || 'SG Recycle Team',
        avatar: undefined,
      },
      tags: post.tags ? (typeof post.tags === 'string' ? post.tags.split(',').map((t: string) => t.trim()) : post.tags) : [],
    }));
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/posts?filters[slug][$eq]=${slug}&populate=*`, {
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch post');
    }

    const data = await response.json();
    
    if (!data.data || data.data.length === 0) {
      return null;
    }

    const post = data.data[0];
    return {
      id: post.id.toString(),
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: formatContentToHtml(post.content || ''),
      featuredImage: post.featuredImage?.url 
        ? `${STRAPI_URL}${post.featuredImage.url}?v=${encodeURIComponent(post.updatedAt)}`
        : undefined,
      publishedDate: post.publishedAt,
      author: {
        name: post.author || 'SG Recycle Team',
        avatar: undefined,
      },
      tags: post.tags ? (typeof post.tags === 'string' ? post.tags.split(',').map((t: string) => t.trim()) : post.tags) : [],
    };
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

export async function getAllBlogSlugs(): Promise<string[]> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/posts?fields[0]=slug`, {
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch slugs');
    }

    const data = await response.json();
    return data.data.map((post: any) => post.slug);
  } catch (error) {
    console.error('Error fetching blog slugs:', error);
    return [];
  }
}

export async function getFeaturedBlogPosts(limit: number = 3): Promise<BlogPost[]> {
  try {
    const allPosts = await getAllBlogPosts();
    return allPosts.slice(0, limit);
  } catch (error) {
    console.error('Error fetching featured blog posts:', error);
    return [];
  }
}

// Calculate reading time based on content
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const textContent = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
  const wordCount = textContent.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

// Convert Strapi content to HTML with proper formatting
export function formatContentToHtml(content: string): string {
  if (!content) return '';
  
  // Parse Markdown to HTML
  return md.render(content);
}

// Format date for display
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
