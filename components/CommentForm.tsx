import React, { useState } from 'react';

interface CommentFormProps {
  onSubmit: (author: string, text: string) => void;
}

const CommentForm: React.FC<CommentFormProps> = ({ onSubmit }) => {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) {
      setError('Name and comment cannot be empty.');
      return;
    }
    onSubmit(author, text);
    setAuthor('');
    setText('');
    setError('');
  };

  return (
    <div className="mt-12 p-8 bg-stone-50 dark:bg-stone-800/20 rounded-lg border border-stone-200 dark:border-stone-700">
      <h3 className="text-2xl font-bold text-stone-800 dark:text-stone-200 mb-6">Leave a Reply</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Name</label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 dark:border-stone-600 bg-transparent dark:text-stone-200 rounded-md focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] transition"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">Comment</label>
            <textarea
              id="comment"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 dark:border-stone-600 bg-transparent dark:text-stone-200 rounded-md focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] transition"
              placeholder="Write your comment here..."
            ></textarea>
          </div>
        </div>
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
        <div className="mt-6 text-right">
          <button
            type="submit"
            className="bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900 font-bold py-2 px-8 rounded-full hover:bg-stone-900 dark:hover:bg-white transition-colors duration-300"
          >
            Post Comment
          </button>
        </div>
      </form>
    </div>
  );
};

export default CommentForm;
