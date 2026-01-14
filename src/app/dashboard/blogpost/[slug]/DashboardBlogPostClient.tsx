'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SingleBlogPostAnalysis from '@/app/components/blogs/SingleBlogPostAnalysis';
import { BlogListPost } from '@/app/components/blogs/blogUtils';
import { ContentBlock } from '@/app/components/blogs/contentUtils';

// Define a type that matches what page.tsx fetches and passes
interface FullPost extends BlogListPost {
  fullContent: ContentBlock[];
}

interface DashboardBlogPostClientProps {
  initialPost: FullPost;
}

const DashboardBlogPostClient: React.FC<DashboardBlogPostClientProps> = ({ initialPost }) => {
  const router = useRouter();
  const [currentPost, setCurrentPost] = useState<BlogListPost>(() => {
    // Ensure initialPost.content is correctly set for SingleBlogPostAnalysis
    // SingleBlogPostAnalysis expects 'content' directly, not 'fullContent'
    return {
      ...initialPost,
      content: initialPost.fullContent, // Map fullContent to content
    };
  });

  // Effect to update currentPost if initialPost changes (e.g., from server re-render)
  useEffect(() => {
    setCurrentPost({
      ...initialPost,
      content: initialPost.fullContent,
    });
  }, [initialPost]);

  const handleBack = () => {
    router.push('/dashboard'); // Navigate back to the blog list on the dashboard
  };

  const handlePostUpdate = (updatedPost: BlogListPost) => {
    // This function is called when SingleBlogPostAnalysis applies upgrades.
    // We need to update the local state to reflect these changes.
    setCurrentPost(updatedPost);
    // In a real application, you might also want to send this updatedPost to your backend API
    // to persist the changes, and then potentially re-fetch the full post data if necessary.
  };

  return (
    <SingleBlogPostAnalysis
      post={currentPost}
      onBack={handleBack}
      onPostUpdate={handlePostUpdate}
    />
  );
};

export default DashboardBlogPostClient;
