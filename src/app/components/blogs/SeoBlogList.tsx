'use client';

import Link from 'next/link';
import { Edit2, Eye } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import componentStyles from './SeoBlogList.module.css';

export type BlogListPost = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: string;
  keywords: string[];
  published: boolean;
  date: string;
  readTime?: string;
  excerpt?: string;
  Canonical?: string;
  author?: string;
};

type RawBlogPost = BlogListPost & {
  contentFile?: string;
};

type EditFormState = {
  title: string;
  category: string;
  content: string;
  keywordsText: string;
  image: string;
  Canonical: string;
  date: string;
  published: boolean;
  author: string;
};

const defaultEditFormState: EditFormState = {
  title: '',
  category: '',
  content: '',
  keywordsText: '',
  image: '',
  Canonical: '',
  date: '',
  published: false,
  author: '',
};

const makeExcerpt = (content?: string, limit = 140) => {

  if (!content) return '';
  const trimmed = content.trim();
  if (trimmed.length <= limit) return trimmed;
  return `${trimmed.slice(0, limit).trim()}…`;
};

const normalizePost = (post: RawBlogPost): BlogListPost => ({
  ...post,
  keywords: Array.isArray(post.keywords) ? post.keywords : [],
  excerpt: post.excerpt ?? makeExcerpt(post.content),

  content: post.content ?? '',
  image: post.image ?? '',
  category: post.category ?? '',
});

const surfaceStyles: CSSProperties = {
  border: '1px solid rgba(28, 36, 45, 0.08)',
  borderRadius: '16px',
  background: '#fff',
  boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.15)',
  overflow: 'hidden',
  minWidth: '960px',
};

const tableViewportStyles: CSSProperties = {
  width: '100%',
  overflowX: 'auto',
  paddingBottom: '1rem',
};

const listHeaderStyles: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 1.3fr 1.2fr 1.5fr',
  gap: '1.25rem',
  padding: '1.3rem 2rem 1rem',
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: '#64748b',
  fontWeight: 600,
};

const listRowStyles: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 1.3fr 1.2fr 1.5fr',
  gap: '1.25rem',
  alignItems: 'flex-start',
  padding: '1.1rem 2rem',
  borderTop: '1px solid rgba(15, 23, 42, 0.06)',
};

const scoreBadgeBase: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  padding: '0.35rem 0.75rem',
  borderRadius: '999px',
  fontSize: '0.85rem',
  fontWeight: 600,
  width: 'fit-content',
};

const getScoreBadgeStyles = (score: number): CSSProperties => {
  let background = 'rgba(16, 185, 129, 0.18)';
  let color = '#047857';
  if (score < 70 && score >= 40) {
    background = 'rgba(251, 191, 36, 0.22)';
    color = '#92400e';
  } else if (score < 40) {
    background = 'rgba(239, 68, 68, 0.2)';
    color = '#b91c1c';
  }
  return { ...scoreBadgeBase, background, color };
};

const getIndexedBadgeStyles = (status: 'Indexed' | 'Pending' | 'Needs fix'): CSSProperties => {
  const palette: Record<typeof status, { background: string; color: string }> = {
    Indexed: { background: 'rgba(16, 185, 129, 0.18)', color: '#065f46' },
    Pending: { background: 'rgba(251, 191, 36, 0.2)', color: '#92400e' },
    'Needs fix': { background: 'rgba(239, 68, 68, 0.18)', color: '#991b1b' },
  };
  const colors = palette[status];
  return { ...scoreBadgeBase, background: colors.background, color: colors.color };
};

const applyButtonStyles: CSSProperties = {
  padding: '0.45rem 1.25rem',
  borderRadius: '999px',
  border: '1px solid #1d4ed8',
  background: 'linear-gradient(135deg, #1d4ed8, #312e81)',
  color: '#fff',
  fontWeight: 600,
  fontSize: '0.9rem',
  transition: 'opacity 0.2s ease, transform 0.2s ease',
  cursor: 'pointer',
};

const actionCellStyles: CSSProperties = {
  display: 'flex',
  flexDirection: 'row',
  gap: '0.65rem',
  alignItems: 'center',
  justifyContent: 'flex-start',
};

const iconButtonBase: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '38px',
  height: '38px',

  borderRadius: '999px',
  border: '1px solid rgba(15, 23, 42, 0.12)',
  background: '#fff',
  color: '#0f172a',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border 0.2s ease',
  cursor: 'pointer',
};

const iconButtonStyles: CSSProperties = iconButtonBase;

const iconLinkStyles: CSSProperties = {
  ...iconButtonBase,
  textDecoration: 'none',
};

const issueBadgeStyles: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.3rem',
  padding: '0.2rem 0.75rem',
  borderRadius: '999px',
  fontSize: '0.8rem',
  fontWeight: 600,
  background: 'rgba(248, 113, 113, 0.15)',
  color: '#b91c1c',
};

const resolvedBadgeStyles: CSSProperties = {
  ...issueBadgeStyles,
  background: 'rgba(16, 185, 129, 0.15)',
  color: '#0d9488',
};

const detailsButtonStyles: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  padding: '0.4rem 0.95rem',
  borderRadius: '10px',
  border: '1px solid rgba(15, 23, 42, 0.15)',
  background: '#fff',
  fontWeight: 600,
  fontSize: '0.85rem',
  color: '#0f172a',
  cursor: 'pointer',
  transition: 'border-color 0.2s ease, transform 0.2s ease',
};

const modalBackdropStyles: CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(15, 23, 42, 0.65)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
  padding: '1.5rem',
};

const modalCardStyles: CSSProperties = {
  background: '#fff',
  borderRadius: '20px',
  width: 'min(720px, 100%)',
  maxHeight: '90vh',
  overflowY: 'auto',
  boxShadow: '0 25px 60px rgba(15, 23, 42, 0.25)',
  display: 'flex',
  flexDirection: 'column',
};

const modalHeaderStyles: CSSProperties = {
  padding: '1.5rem 1.75rem 1rem',
  borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
  display: 'flex',
  justifyContent: 'space-between',
  gap: '1rem',
};

const modalScoresGridStyles: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
  gap: '0.75rem',
  padding: '1.25rem 1.75rem',
};

const scoreCardStyles: CSSProperties = {
  borderRadius: '14px',
  border: '1px solid rgba(15, 23, 42, 0.06)',
  padding: '0.9rem',
  background: 'linear-gradient(135deg, rgba(248, 250, 252, 0.9), rgba(248, 250, 252, 0.4))',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
};

const modalSectionStyles: CSSProperties = {
  padding: '0 1.75rem 1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.85rem',
};

const issueListStyles: CSSProperties = {
  margin: 0,
  paddingLeft: '1.25rem',
  color: '#475569',
  fontSize: '0.92rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem',
};

const modalFooterStyles: CSSProperties = {
  padding: '1rem 1.75rem 1.5rem',
  borderTop: '1px solid rgba(15, 23, 42, 0.08)',
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '0.75rem',
  flexWrap: 'wrap',
};

const closeButtonStyles: CSSProperties = {
  padding: '0.5rem 1.1rem',
  borderRadius: '10px',
  border: '1px solid rgba(15, 23, 42, 0.15)',
  background: '#fff',
  fontWeight: 600,
  cursor: 'pointer',
};

const TableCell = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ minWidth: 0, ...style }}>{children}</div>
);

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const clampScore = (score: number) => Math.max(0, Math.min(100, Math.round(score)));

const computeReadabilityScore = (content: string) => {
  if (!content) return 40;
  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const words = content.split(/\s+/).filter(Boolean);
  const averageSentenceLength = sentences.length ? words.length / sentences.length : words.length;
  let score = 100;
  if (words.length < 300) {
    score -= 25;
  } else if (words.length < 600) {
    score -= 10;
  }
  if (averageSentenceLength > 22) {
    score -= 25;
  } else if (averageSentenceLength > 16) {
    score -= 10;
  }
  const syllableHeavyWords = words.filter((word) => word.length > 12).length;
  if (syllableHeavyWords / Math.max(words.length, 1) > 0.05) {
    score -= 10;
  }
  return clampScore(score);
};

const computeCrawlScore = (post: BlogListPost) => {
  let score = 100;
  if (!slugRegex.test(post.slug)) {
    score -= 20;
  }
  if (!post.image) {
    score -= 15;
  }
  if (!post.content || post.content.length < 500) {
    score -= 20;
  }
  const headingCount = (post.content.match(/<h[1-6]>/gi) || []).length;
  if (headingCount < 2) {
    score -= 10;
  }
  const linkCount = (post.content.match(/<a\s/gi) || []).length;
  if (linkCount === 0) {
    score -= 10;
  }
  return clampScore(score);
};

const computeIndexedStatus = (post: RawBlogPost): 'Indexed' | 'Pending' | 'Needs fix' => {
  const publishedDate = new Date(post.date);
  const daysSincePublish = (Date.now() - publishedDate.getTime()) / (1000 * 60 * 60 * 24);
  if (!slugRegex.test(post.slug) || !post.Canonical) {
    return 'Needs fix';
  }
  if (daysSincePublish < 3) {
    return 'Pending';
  }
  return 'Indexed';
};

const calculateSeoInsights = (post: BlogListPost) => {
  let technicalScore = 100;
  if (post.title.length < 30 || post.title.length > 60) {
    technicalScore -= 20;
  }
  const metaDescription = post.excerpt ?? makeExcerpt(post.content, 160);
  if (metaDescription.length < 120) {
    technicalScore -= 15;
  } else if (metaDescription.length > 170) {
    technicalScore -= 10;
  }
  if (!slugRegex.test(post.slug)) {
    technicalScore -= 25;
  }

  let onPageScore = 100;
  const wordCount = post.content?.split(/\s+/).length ?? 0;
  if (wordCount < 300) {
    onPageScore -= 25;
  }
  const mainKeyword = post.keywords?.[0];
  if (mainKeyword) {
    const keywordLower = mainKeyword.toLowerCase();
    if (!post.title.toLowerCase().includes(keywordLower)) {
      onPageScore -= 15;
    }
    const intro = post.content?.substring(0, 500).toLowerCase() ?? '';
    if (!intro.includes(keywordLower)) {
      onPageScore -= 15;
    }
  } else {
    onPageScore -= 10;
  }

  const readabilityScore = computeReadabilityScore(post.content);
  const crawlScore = computeCrawlScore(post);
  const indexedStatus = computeIndexedStatus(post as RawBlogPost);

  const keywordRanking = (() => {
    const composite = (technicalScore + onPageScore + readabilityScore + crawlScore) / 4;
    if (!mainKeyword) return 'Keyword missing';
    if (composite >= 85) return 'Top 10 target';
    if (composite >= 65) return 'Top 20 opportunity';
    return 'Needs optimization';
  })();

  return {
    technicalScore: clampScore(technicalScore),
    onPageScore: clampScore(onPageScore),
    readabilityScore,
    crawlScore,
    indexedStatus,
    mainKeyword: mainKeyword ?? 'Not provided',
    keywordRanking,
  };
};

type SeoInsights = ReturnType<typeof calculateSeoInsights>;
type SuggestionPriority = 'high' | 'medium' | 'low';
type SeoSuggestion = { id: string; message: string; priority: SuggestionPriority };

const priorityStyles: Record<SuggestionPriority, { background: string; color: string; label: string }> = {
  high: { background: 'rgba(239, 68, 68, 0.18)', color: '#b91c1c', label: 'High priority' },
  medium: { background: 'rgba(251, 191, 36, 0.2)', color: '#92400e', label: 'Medium priority' },
  low: { background: 'rgba(59, 130, 246, 0.18)', color: '#1d4ed8', label: 'Low priority' },
};

const severityFromScore = (score: number): SuggestionPriority => {
  if (score < 60) return 'high';
  if (score < 80) return 'medium';
  return 'low';
};

const buildSuggestions = (post: BlogListPost, insights: SeoInsights): SeoSuggestion[] => {
  const suggestions: SeoSuggestion[] = [];
  const wordCount = post.content?.split(/\s+/).filter(Boolean).length ?? 0;
  const metaDescription = post.excerpt ?? makeExcerpt(post.content, 160);
  const headings = (post.content.match(/<h[1-6]>/gi) || []).length;
  const linkCount = (post.content.match(/<a\s/gi) || []).length;
  const addSuggestion = (message: string, priority: SuggestionPriority) => {
    suggestions.push({ id: `${post.id}-${suggestions.length}`, message, priority });
  };

  if (insights.indexedStatus !== 'Indexed') {
    addSuggestion(`Indexing status is "${insights.indexedStatus}". Re-submit the URL in Search Console.`, 'medium');
  }

  if (insights.technicalScore < 80) {
    addSuggestion('Improve your page title and meta description.', severityFromScore(insights.technicalScore));
  }

  if (insights.onPageScore < 80) {
    addSuggestion('Improve your page content and structure.', severityFromScore(insights.onPageScore));
  }

  if (insights.readabilityScore < 80) {
    addSuggestion('Improve your content readability.', severityFromScore(insights.readabilityScore));
  }

  if (insights.crawlScore < 80) {
    addSuggestion('Improve your page crawlability.', severityFromScore(insights.crawlScore));
  }

  return suggestions;
};

const SeoBlogList = () => {
  const PAGE_SIZE = 4;
  const [currentPage, setCurrentPage] = useState(1);
  const [rawPosts, setRawPosts] = useState<RawBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [flashMessage, setFlashMessage] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [editingPost, setEditingPost] = useState<BlogListPost | null>(null);
  const [editForm, setEditForm] = useState<EditFormState>(defaultEditFormState);

  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const fetchPosts = async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const response = await fetch('/api/blogs', { cache: 'no-store' });
        if (!response.ok) {
          throw new Error('Unable to load blog posts.');
        }
        const data = (await response.json()) as RawBlogPost[];
        if (isActive) {
          setRawPosts(data);
        }
      } catch (error) {
        if (isActive) {
          setLoadError(error instanceof Error ? error.message : 'Failed to load blog posts.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchPosts();
    return () => {
      isActive = false;
    };
  }, []);

  const normalizedPosts = useMemo<BlogListPost[]>(() => rawPosts.map(normalizePost), [rawPosts]);

  const totalPages = Math.max(1, Math.ceil(normalizedPosts.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const start = (currentPage - 1) * PAGE_SIZE;
  const paginatedPosts = normalizedPosts.slice(start, start + PAGE_SIZE);

  const handlePageChange = (direction: 'prev' | 'next') => {
    setCurrentPage((prev: number) => {
      if (direction === 'prev') return Math.max(1, prev - 1);
      return Math.min(totalPages, prev + 1);
    });
  };

  useEffect(() => {
    if (!flashMessage) return;
    const timeout = setTimeout(() => setFlashMessage(null), 4000);
    return () => clearTimeout(timeout);
  }, [flashMessage]);

  if (loading) {
    return <p style={{ textAlign: 'center', padding: '2rem 0' }}>Loading blog posts…</p>;
  }

  if (loadError) {
    return (
      <p style={{ textAlign: 'center', padding: '2rem 0', color: '#b91c1c' }}>
        {loadError}
      </p>
    );
  }

  if (!normalizedPosts.length) {
    return <p style={{ textAlign: 'center', padding: '2rem 0' }}>No blog posts available.</p>;
  }

  const openEditModal = (post: BlogListPost) => {
    setEditingPost(post);
    setEditError(null);
    setEditForm({
      title: post.title ?? '',
      category: post.category ?? '',
      content: post.content ?? '',
      keywordsText: Array.isArray(post.keywords) ? post.keywords.join(', ') : '',
      image: post.image ?? '',
      Canonical: post.Canonical ?? '',
      date: post.date ?? '',
      published: post.published ?? false,
      author: post.author ?? '',
    });
  };

  const closeEditModal = () => {
    setEditingPost(null);
    setEditError(null);
    setSavingEdit(false);
    setEditForm(defaultEditFormState);
  };

  const handleEditFieldChange = <K extends keyof EditFormState>(field: K, value: EditFormState[K]) => {
    setEditForm((prev: EditFormState) => ({ ...prev, [field]: value }));
  };

  const handleEditSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingPost) return;
    setSavingEdit(true);

    setEditError(null);

    const keywordsArray = editForm.keywordsText
      .split(',')
      .map((keyword: string) => keyword.trim())
      .filter((value: string): value is string => Boolean(value));

    const updates = {
      title: editForm.title.trim(),
      category: editForm.category.trim(),
      content: editForm.content,
      image: editForm.image.trim(),
      Canonical: editForm.Canonical.trim(),
      date: editForm.date.trim(),
      published: editForm.published,
      keywords: keywordsArray,
    };

    try {
      const response = await fetch('/api/blogs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: editingPost.slug, updates }),
      });

      const result = await response.json();

      if (!response.ok) {
        const message = typeof result?.error === 'string' ? result.error : 'Failed to update blog post.';
        setEditError(message);
        return;
      }

      const updatedPost = normalizePost(result.post as RawBlogPost);

      setRawPosts((prev) =>
        prev.map((post) => (post.slug === updatedPost.slug ? { ...post, ...updatedPost } : post))
      );

      setFlashMessage({ type: 'success', message: 'Blog post updated successfully.' });
      closeEditModal();
    } catch (error) {
      console.error('Failed to update blog post', error);
      setEditError('Unexpected error while saving changes.');
    } finally {
      setSavingEdit(false);
    }
  };

  const flashBanner =
    flashMessage &&
    (() => {
      const flashClass = `${componentStyles.flashMessage} ${
        flashMessage.type === 'success' ? componentStyles.flashSuccess : componentStyles.flashError
      }`;
      return (
        <div className={flashClass} role="status">
          {flashMessage.message}
        </div>
      );
    })();

  const editingModal =
    editingPost &&
    (() => (
      <div style={modalBackdropStyles} role="dialog" aria-modal="true">
        <div style={modalCardStyles}>
          <div style={modalHeaderStyles}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Edit Blog Post</h3>
              <p style={{ margin: '0.2rem 0 0', color: '#475569', fontSize: '0.9rem' }}>Slug: {editingPost.slug}</p>
            </div>
            <button type="button" onClick={closeEditModal} style={closeButtonStyles}>
              Close
            </button>
          </div>
          <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Title
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(event) => handleEditFieldChange('title', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem' }}
                  required
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Category
                <input
                  type="text"
                  value={editForm.category}
                  onChange={(event) => handleEditFieldChange('category', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Hero Image URL
                <input
                  type="text"
                  value={editForm.image}
                  onChange={(event) => handleEditFieldChange('image', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Canonical URL
                <input
                  type="text"
                  value={editForm.Canonical}
                  onChange={(event) => handleEditFieldChange('Canonical', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Content / Excerpt
                <textarea
                  value={editForm.content}
                  onChange={(event) => handleEditFieldChange('content', event.target.value)}
                  rows={5}
                  style={{
                    borderRadius: '10px',
                    border: '1px solid rgba(15,23,42,0.15)',
                    padding: '0.65rem',
                    resize: 'vertical',
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Keywords (comma separated)
                <textarea
                  value={editForm.keywordsText}
                  onChange={(event) => handleEditFieldChange('keywordsText', event.target.value)}
                  rows={3}
                  style={{
                    borderRadius: '10px',
                    border: '1px solid rgba(15,23,42,0.15)',
                    padding: '0.65rem',
                    resize: 'vertical',
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 600 }}>
                Publish Date (YYYY-MM-DD)
                <input
                  type="text"
                  value={editForm.date}
                  onChange={(event) => handleEditFieldChange('date', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem' }}
                />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={editForm.published}
                  onChange={(event) => handleEditFieldChange('published', event.target.checked)}
                />
                Published
              </label>
              {editError && (
                <p style={{ margin: 0, color: '#b91c1c', fontWeight: 600, fontSize: '0.9rem' }}>{editError}</p>
              )}
            </div>
            <div style={modalFooterStyles}>
              <button type="button" style={closeButtonStyles} onClick={closeEditModal}>
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  ...applyButtonStyles,
                  background: savingEdit ? 'rgba(59,130,246,0.65)' : applyButtonStyles.background,
                  opacity: savingEdit ? 0.8 : 1,
                }}
                disabled={savingEdit}
              >
                {savingEdit ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    ))();

  return (
    <div style={tableViewportStyles}>
      <div style={surfaceStyles}>
        {flashBanner}

        <div style={listHeaderStyles}>
          <span>Title</span>
          <span>Published</span>
          <span>Main Keyword</span>
          <span>Optimization</span>
          <span>Actions</span>
        </div>
        <div>
          {paginatedPosts.map((post) => {
            const seoInsights = calculateSeoInsights(post);
            const optimizationScore = Math.round(
              (seoInsights.technicalScore +
                seoInsights.onPageScore +
                seoInsights.readabilityScore +
                seoInsights.crawlScore) /
                4
            );

            return (
              <div key={post.id} style={listRowStyles}>
                <TableCell>
                  <Link href={`/blogs/${post.slug}`} className={componentStyles.titleLink}>
                    {post.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <time dateTime={post.date} style={{ color: '#475569' }}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </TableCell>
                <TableCell>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{seoInsights.mainKeyword}</span>
                </TableCell>
                <TableCell>
                  <div style={getScoreBadgeStyles(optimizationScore)}>
                    <span>Optimization</span>
                    <strong>{optimizationScore}/100</strong>
                  </div>
                </TableCell>
                <TableCell style={actionCellStyles}>
                  <button
                    type="button"
                    style={iconButtonStyles}
                    onClick={() => openEditModal(post)}
                    aria-label={`Edit ${post.title}`}
                  >
                    <Edit2 size={16} />
                  </button>
                  <Link href={`/blogs/${post.slug}`} style={iconLinkStyles} aria-label={`View ${post.title}`}>
                    <Eye size={16} />
                  </Link>
                </TableCell>
              </div>
            );
          })}
        </div>
        {totalPages > 1 && (
          <div className={componentStyles.pagination}>
            <button
              type="button"
              onClick={() => handlePageChange('prev')}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => handlePageChange('next')}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
      {editingModal}
    </div>
  );
};

export default SeoBlogList;