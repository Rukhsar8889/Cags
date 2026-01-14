'use client'

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Loader2, Zap } from 'lucide-react';
import type { BlogListPost } from './blogUtils';
import type { RawBlogPost } from './blogUtils';
import {
  applyButtonStyles,
  buildSuggestions,
  calculateSeoInsights,
  priorityStyles,
  renderContentToHtml,
  // ContentBlock, // ContentBlock is now imported from contentUtils via blogUtils
  normalizePost,
} from './blogUtils'
interface SingleBlogPostAnalysisProps {
  post: BlogListPost // Initial post data, may be partial
  onBack: () => void
  onPostUpdate: (updatedPost: BlogListPost) => void
}

const SingleBlogPostAnalysis = ({ post: initialPost, onBack, onPostUpdate }: SingleBlogPostAnalysisProps) => {
  const [post, setPost] = useState<BlogListPost | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isApplying, setIsApplying] = useState(false)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [highlightedContent, setHighlightedContent] = useState<string>('')
  useEffect(() => {
    const fetchFullPost = async () => {
      setIsLoading(true)
      try {
        const response = await fetch(`/api/blogs?slug=${initialPost.slug}`)
        if (!response.ok) {
          throw new Error('Failed to fetch full post data')
        }
        const fullPostData = await response.json();
        const postData = fullPostData.post || fullPostData;
        setPost(normalizePost(postData as RawBlogPost));
      } catch (error: any) {
        console.error(error)
        setPost(initialPost) // Fallback to initial data on error
      } finally {
        setIsLoading(false)
      }
    }

    fetchFullPost()
  }, [initialPost, initialPost.slug])

  const fullHtmlContent = useMemo(() => (post ? renderContentToHtml(post.content) : ''), [post]);
  const insights = useMemo(() => (post ? calculateSeoInsights({ ...post, title: post.title ?? '', content: fullHtmlContent }) : null), [
    post,
    fullHtmlContent,
  ]);
  const suggestions = useMemo(
    () => (post && insights ? buildSuggestions(post, insights) : []),
    [post, insights, fullHtmlContent],
  )

  useEffect(() => {
    if (!post?.content) {
      setHighlightedContent('<p>No content available for this blog post.</p>');
      return;
    }

    let content = renderContentToHtml(post.content); // post.content is now guaranteed ContentBlock[]
    if (!content) {
      content = `<p><em>Note: HTML rendering produced empty output.</em></p>`;
    }

    // Apply highlighting for long paragraphs
    suggestions.forEach(suggestion => {
      const suggestionId = suggestion.id.split('-').pop();
      if (suggestionId === 'long-paragraphs') {
        content = content.replace(/<p>([^<]{200,})<\/p>/g, '<p style="background-color: rgba(254, 226, 226, 0.7); border-left: 3px solid #ef4444; padding-left: 8px;">$&</p>');
      }
    });
    setHighlightedContent(content);
  }, [post, suggestions, renderContentToHtml]); // Depend on post, suggestions, and renderContentToHtml

  const handleApplyAll = async () => {
    if (!post) return
    setIsApplying(true)
    // This is a simplified example of applying updates.
    const updatedPostData = { ...post }
    if (suggestions.some(s => s.id.endsWith('title-long'))) {
      updatedPostData.title = updatedPostData.title.substring(0, 57).trim() + '...'
    }
    if (suggestions.some(s => s.id.endsWith('no-canonical'))) {
      updatedPostData.Canonical = `/blogs/${updatedPostData.slug}`
    }

    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API delay for applying upgrades

    onPostUpdate(updatedPostData)
    setPost(updatedPostData) // Update local state to reflect changes immediately
    setIsApplying(false)
  }

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', gap: '1rem', color: '#475569' }}>
        <Loader2 className="animate-spin" size={24} />
        Loading full post analysis...
      </div>
    )
  }

  if (fetchError || !post || !insights) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#b91c1c' }}>
        Error loading post analysis: {fetchError || 'An unexpected error occurred.'}
        <button onClick={onBack} style={{ marginLeft: '1rem', background: 'none', border: '1px solid #ccc', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>
          Go Back
        </button>
      </div>
    )
  }

  const overallScore = Math.round((insights.technicalScore + insights.onPageScore + insights.readabilityScore + insights.crawlScore) / 4)

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#475569', fontWeight: 600 }}>
        <ArrowLeft size={20} />
        Back to Blog List
      </button>

      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#1e293b', margin: 0 }}>{post.title}</h1>
        <a href={`/blogs/${post.slug}`} target="_blank" rel="noopener noreferrer" style={{ color: '#3b82f6', textDecoration: 'none', marginTop: '0.5rem', display: 'inline-block' }}>
          {`/blogs/${post.slug}`}
        </a>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '1.5rem' }}>
          <h2 style={{ marginTop: 0, color: '#1e293b', marginBottom: '1rem' }}>Content Preview</h2>
          <div 
            className="prose" 
            style={{ color: '#334155', maxWidth: '100%' }} 
            dangerouslySetInnerHTML={{ __html: highlightedContent }} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '2rem' }}>
          <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '1.5rem' }}>
            <h2 style={{ marginTop: 0, color: '#1e293b' }}>SEO Score: {overallScore}/100</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', color: '#475569', fontSize: '0.9rem' }}>
              <div>Technical: {insights.technicalScore}</div>
              <div>On-Page: {insights.onPageScore}</div>
              <div>Readability: {insights.readabilityScore}</div>
              <div>Crawlability: {insights.crawlScore}</div>
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ marginTop: 0, color: '#1e293b' }}>Suggestions</h2>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
              {suggestions.length > 0 ? suggestions.map(suggestion => (
                <li key={suggestion.id} style={{ display: 'flex', alignItems: 'start', gap: '0.75rem' }}>
                  <div style={{...priorityStyles[suggestion.priority], padding: '0.2rem 0.5rem', fontSize: '0.75rem', borderRadius: '6px', flexShrink: 0, textTransform: 'capitalize' }}>{suggestion.priority}</div>
                  <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>{suggestion.message}</p>
                </li>
              )) : <p style={{color: '#475569'}}>No suggestions at the moment. Great job!</p>}
            </ul>
            {suggestions.length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <button onClick={handleApplyAll} disabled={isApplying} style={{...applyButtonStyles, width: '100%', justifyContent: 'center', opacity: isApplying ? 0.6 : 1}}>
                  <Zap size={16} />
                  {isApplying ? 'Applying...' : 'Apply Upgrades'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SingleBlogPostAnalysis