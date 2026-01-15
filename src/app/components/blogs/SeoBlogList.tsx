'use client';

import Link from 'next/link';
import { Edit2, Eye } from 'lucide-react';
import { useEffect, useMemo, useState, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import componentStyles from './SeoBlogList.module.css';
import {
  type BlogListPost,
  type RawBlogPost,
  normalizePost,
  calculateSeoInsights,
  applyButtonStyles,
} from './blogUtils';
import { renderContentToHtml } from './blogUtils';
import SingleBlogPostAnalysis from './SingleBlogPostAnalysis';

type SeoInsights = ReturnType<typeof calculateSeoInsights>;

type AnalyzedBlogListPost = BlogListPost & {
  seoInsights: SeoInsights;
  optimizationScore: number;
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

const SeoBlogList = () => {
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [rawPosts, setRawPosts] = useState<RawBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [flashMessage, setFlashMessage] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [editingPost, setEditingPost] = useState<AnalyzedBlogListPost | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditFormState>(defaultEditFormState);
  const [viewingPost, setViewingPost] = useState<BlogListPost | null>(null);

  const imageInputRef = useRef<HTMLInputElement>(null);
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

  // Calculate SEO scores for all posts
  const normalizedPosts = useMemo(() => {
    return rawPosts.map((post) => {
      const normalized = normalizePost(post);
      // Calculate SEO insights for each post
      const seoInsights = calculateSeoInsights({ 
        ...normalized, 
        title: normalized.title ?? '', 
        content: renderContentToHtml(normalized.content) 
      });
      
      // Calculate overall optimization score (average of all scores)
      const optimizationScore = Math.round(
        (seoInsights.technicalScore +
          seoInsights.onPageScore +
          seoInsights.readabilityScore +
          seoInsights.crawlScore) /
          4
      );
      
      return {
        ...normalized,
        seoInsights,
        optimizationScore
      };
    });
  }, [rawPosts]);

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

  const handlePostUpdate = (updatedPost: BlogListPost) => {
    setRawPosts((prev) =>
      prev.map((p) => (p.slug === updatedPost.slug ? { ...p, ...updatedPost } : p))
    );
    setViewingPost(updatedPost);
    setFlashMessage({ type: 'success', message: 'Post upgrades applied!' });
  };

  if (viewingPost) {
    return <SingleBlogPostAnalysis post={viewingPost} onBack={() => setViewingPost(null)} onPostUpdate={handlePostUpdate} />;
  }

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

  const openEditModal = (post: AnalyzedBlogListPost) => {
    setEditingPost(post);
    setEditError(null);
    setImagePreview(null);
    setEditForm({
      title: post.title ?? '',
      category: post.category ?? '',
      content: post.content ? renderContentToHtml(post.content) : '',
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
    if (imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(null);
    setEditForm(defaultEditFormState);
  };

  const handleEditFieldChange = <K extends keyof EditFormState>(field: K, value: EditFormState[K]) => {
    setEditForm((prev: EditFormState) => ({ ...prev, [field]: value }));
  };

  const handleImageFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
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
              <h3 style={{ margin: 0, fontSize: '1.15rem',color:'black' }}>Edit Blog Post</h3>
              <p style={{ margin: '0.2rem 0 0', color: '#475569', fontSize: '0.9rem' }}>Slug: {editingPost.slug}</p>
            </div>
            <button type="button" className='text-black border-black' onClick={closeEditModal} style={closeButtonStyles}>
              Close
            </button>
          </div>
          <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ color:'black',display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 500 }}>
                Title
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(event) => handleEditFieldChange('title', event.target.value)}
                  style={{ borderRadius: '10px',color:'black', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem' }}
                  required
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 500,color:'black' }}>
                Category
                <input
                  type="text"
                  value={editForm.category}
                  onChange={(event) => handleEditFieldChange('category', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem',color:'black' }}
                />
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 500, color: 'black' }}>Hero Image</label>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <img
                    src={imagePreview || editForm.image || '/images/placeholder.jpg'}
                    alt="Hero preview"
                    style={{ width: '120px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(15,23,42,0.1)' }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <input
                      type="text"
                      placeholder="Enter image URL"
                      value={editForm.image}
                      onChange={(event) => handleEditFieldChange('image', event.target.value)}
                      style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem', color: 'black', width: '100%' }}
                    />
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(15, 23, 42, 0.15)',
                        background: '#f8fafc',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'center',
                        color: 'black'
                      }}
                    >
                      Upload an Image
                    </button>
                  </div>
                </div>
                <input
                  type="file"
                  ref={imageInputRef}
                  style={{ display: 'none' }}
                  onChange={handleImageFileChange}
                  accept="image/*"
                />
                <p style={{fontSize: '0.8rem', color: '#64748b', margin: '0.25rem 0 0'}}>
                  Note: Uploading shows a preview. You must still provide a permanent URL to save.
                </p>
              </div>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 500,color:'black' }}>
                Canonical URL
                <input
                  type="text"
                  value={editForm.Canonical}
                  onChange={(event) => handleEditFieldChange('Canonical', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem',color:'black' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 500 ,color:'black'}}>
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
                    color:'black',
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 500,color:'black' }}>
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
                    color:'black',
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 500,color:'black' }}>
                Publish Date (YYYY-MM-DD)
                <input
                  type="text"
                  value={editForm.date}
                  onChange={(event) => handleEditFieldChange('date', event.target.value)}
                  style={{ borderRadius: '10px', border: '1px solid rgba(15,23,42,0.15)', padding: '0.65rem',color:'black' }}
                />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500,color:'black' }}>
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
              <button type="button" className='text-black border-black' style={closeButtonStyles} onClick={closeEditModal}>
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  ...applyButtonStyles,
                  background: savingEdit ? 'rgba(13, 13, 14, 0.65)' : applyButtonStyles.background,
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

        <div style={listHeaderStyles} className="px-4 text-black stripped py-2">
          <span className='w-[450px]'>Title</span>
          <span>Published</span>
          <span className='w-[200px]'>Main Keyword</span>
          {/* <span className='text-center'>Score</span> */}
          <span>Actions</span>
        </div>
        <div>
          {paginatedPosts.map((post) => (
            <div key={post.id} style={listRowStyles} className="w-auto table-stripped px-4 py-1">
                <TableCell style={{ width: '450px' }}>
                  <Link href={`/blogs/${post.slug}`} className={`${componentStyles.titleLink}  w-full`}>
                    {post.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <time dateTime={post.date} style={{ color: '#475569', fontSize: '12px' }}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </TableCell>
                <TableCell style={{ width: '200px' }}>
                  <span style={{ fontWeight: 500, color: '#0f172a', fontSize: '12px' }}>
                    {post.seoInsights.mainKeyword}
                  </span>
                </TableCell>
                {/* <TableCell style={{ textAlign: 'center' }}>
                  <div style={getScoreBadgeStyles(post.optimizationScore)}>
                    <strong>{post.optimizationScore}/100</strong>
                  </div>
                </TableCell> */}
                <TableCell style={actionCellStyles}>
                  <button
                    type="button"
                    style={iconButtonStyles}
                    onClick={() => openEditModal(post)}
                    aria-label={`Edit ${post.title}`}
                  >
                    <Edit2 size={14} />
                  </button>
                  <Link
                    href={`/blogs/${post.slug}`}
                    target="_blank" // Opens the blog post in a new tab
                    style={iconButtonStyles} // Reuses the existing icon button styles
                    aria-label={`View analysis for ${post.title}`}>
                    <Eye size={14} />
                  </Link>
                </TableCell>
            </div>
          ))}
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