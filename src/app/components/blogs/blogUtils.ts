import { ContentBlock, renderContentBlocksToHtml } from './contentUtils';

export type BlogListPost = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: ContentBlock[];
  keywords: string[];
  published: boolean;
  date: string;
  Canonical?: string;
  author?: string;
};

export type RawBlogPost = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: ContentBlock[] | string; // Raw content can be structured or a plain string
  keywords: string[];
  published: boolean;
  date: string;
  Canonical?: string;
  author?: string;
};

export function normalizePost(rawPost: RawBlogPost): BlogListPost {
  return {
    id: rawPost.id,
    slug: rawPost.slug,
    title: rawPost.title,
    image: rawPost.image,
    category: rawPost.category,
    content: Array.isArray(rawPost.content)
      ? rawPost.content
      : [{ type: 'paragraph', text: rawPost.content || '' }], // Ensure content is always ContentBlock[]

    keywords: rawPost.keywords || [], // Ensure keywords is always an array
    published: rawPost.published,
    date: rawPost.date,
    Canonical: rawPost.Canonical,
    author: rawPost.author,
  };
}

export function renderContentToHtml(contentBlocks: ContentBlock[]): string {
  return renderContentBlocksToHtml(contentBlocks);
}

export const applyButtonStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.75rem 1.25rem',
  borderRadius: '12px',
  background: '#3b82f6',
  color: '#fff',
  fontWeight: 600,
  fontSize: '1rem',
  border: 'none',
  cursor: 'pointer',
  transition: 'background-color 0.2s ease',
  '&:hover': {
    backgroundColor: '#2563eb',
  },
};

export const priorityStyles = {
  high: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
  },
  medium: {
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    color: '#f59e0b',
  },
  low: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    color: '#10b981',
  },
};

export function calculateSeoInsights(post: { title: string; content: string; keywords: string[] }): any {
  // Placeholder for actual SEO insight calculation
  return {
    technicalScore: 80,
    onPageScore: 75,
    readabilityScore: 70,
    crawlScore: 85,
    mainKeyword: post.keywords[0] || 'N/A',
  };
}

export function buildSuggestions(post: BlogListPost, insights: any): { id: string; message: string; priority: 'high' | 'medium' | 'low' }[] {
  const suggestions: { id: string; message: string; priority: 'high' | 'medium' | 'low' }[] = [];
  if (post.title.length > 60) {
    suggestions.push({ id: 'title-long', message: 'Title is too long. Consider shortening it for better SEO.', priority: 'high' as const });
  }
  if (!post.Canonical) {
    suggestions.push({ id: 'no-canonical', message: 'Add a canonical URL to prevent duplicate content issues.', priority: 'medium' as const });
  }
  // Add more suggestions based on insights
  return suggestions;
}