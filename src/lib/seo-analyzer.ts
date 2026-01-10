// lib/seo-analyzer.ts

interface BlogPostJson {
  title: string;
  description: string;
  content: string; // HTML or Markdown
  slug: string;
  keywords?: string[];
}

interface SeoResult {
  score: number; // 0 to 100
  issues: string[];
  technicalDetails: {
    titleLength: number;
    descriptionLength: number;
    wordCount: number;
  };
}

export function analyzeSeo(post: BlogPostJson): SeoResult {
  const issues: string[] = [];
  let score = 100;

  // --- 1. Technical SEO Checks ---

  // Title Length (Ideal: 50-60 characters)
  if (post.title.length < 30) {
    score -= 10;
    issues.push("Title is too short (aim for 50-60 chars).");
  } else if (post.title.length > 60) {
    score -= 10;
    issues.push("Title is too long (aim for 50-60 chars).");
  }

  // Meta Description Length (Ideal: 150-160 characters)
  if (!post.description || post.description.length < 120) {
    score -= 10;
    issues.push("Meta description is too short or missing.");
  } else if (post.description.length > 160) {
    score -= 5;
    issues.push("Meta description is too long (keep under 160 chars).");
  }

  // Slug Check (URL friendly)
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  if (!slugRegex.test(post.slug)) {
    score -= 20;
    issues.push("Slug is not URL-friendly (use lowercase-kebab-case).");
  }

  // --- 2. Content/On-Page SEO Checks ---

  // Word Count (Simple estimation)
  const wordCount = post.content.split(/\s+/).length;
  if (wordCount < 300) {
    score -= 15;
    issues.push("Content is too thin (aim for at least 300 words).");
  }

  // Keyword Presence (if keywords provided)
  if (post.keywords && post.keywords.length > 0) {
    const mainKeyword = post.keywords[0].toLowerCase();
    if (!post.title.toLowerCase().includes(mainKeyword)) {
      score -= 10;
      issues.push(`Main keyword "${mainKeyword}" missing from title.`);
    }
    // Check first 100 words of content
    const firstParagraph = post.content.substring(0, 500).toLowerCase();
    if (!firstParagraph.includes(mainKeyword)) {
      score -= 10;
      issues.push(`Main keyword "${mainKeyword}" missing from introduction.`);
    }
  }

  // Clamp score between 0 and 100
  score = Math.max(0, score);

  return {
    score,
    issues,
    technicalDetails: {
      titleLength: post.title.length,
      descriptionLength: post.description?.length || 0,
      wordCount,
    },
  };
}