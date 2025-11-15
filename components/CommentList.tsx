import React from 'react';
import type { Comment } from '../types';

interface CommentListProps {
  comments: Comment[];
}

const CommentList: React.FC<CommentListProps> = ({ comments }) => {
  if (comments.length === 0) {
    return <p className="text-stone-500 dark:text-stone-400 py-4">Be the first to leave a comment.</p>;
  }

  return (
    <div className="space-y-8">
      {comments.map((comment) => (
        <div key={comment.id} className="flex space-x-4">
          <div className="flex-shrink-0">
            {/* Simple avatar based on name initial */}
            <div className="w-12 h-12 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center">
                <span className="text-xl font-bold text-stone-500 dark:text-stone-400">{comment.author.charAt(0).toUpperCase()}</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline">
                <p className="font-bold text-stone-800 dark:text-stone-200">{comment.author}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400">{comment.date}</p>
            </div>
            <p className="text-stone-600 dark:text-stone-300 mt-2 whitespace-pre-wrap">{comment.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommentList;