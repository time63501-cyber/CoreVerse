import React, { useState, useEffect } from 'react';
import type { Comment } from '../types';
import CommentList from './CommentList';
import CommentForm from './CommentForm';

interface CommentsSectionProps {
  postId: number;
}

const CommentsSection: React.FC<CommentsSectionProps> = ({ postId }) => {
  const [comments, setComments] = useState<Comment[]>([]);

  // Load comments from localStorage
  useEffect(() => {
    try {
        const storedComments = localStorage.getItem(`comments_post_${postId}`);
        if (storedComments) {
            setComments(JSON.parse(storedComments));
        } else {
            setComments([]); // Ensure comments array is cleared when post changes
        }
    } catch (error) {
        console.error("Failed to parse comments from localStorage", error);
        setComments([]);
    }
  }, [postId]);

  const handleAddComment = (author: string, text: string) => {
    const newComment: Comment = {
      id: new Date().toISOString(),
      postId: postId,
      author,
      text,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    };

    const updatedComments = [...comments, newComment];
    setComments(updatedComments);
    try {
        localStorage.setItem(`comments_post_${postId}`, JSON.stringify(updatedComments));
    } catch (error) {
        console.error("Failed to save comments to localStorage", error);
    }
  };

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-8 border-b border-stone-200 dark:border-stone-700 pb-4">
        Comments ({comments.length})
      </h2>
      <CommentList comments={comments} />
      <CommentForm onSubmit={handleAddComment} />
    </div>
  );
};

export default CommentsSection;