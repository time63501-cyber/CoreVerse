import React from 'react';

interface AuthorBioProps {
  author: string;
  avatar: string;
}

const AuthorBio: React.FC<AuthorBioProps> = ({ author, avatar }) => {
  const bio = "Goutham is a writer and creator passionate about the intersection of technology, design, and mindfulness. He explores how we can live more intentional lives in a fast-paced world. When he's not writing, he's exploring new coffee shops and reading a good book.";

  return (
    <div className="my-16 p-8 bg-stone-50 dark:bg-stone-800/20 rounded-lg border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row items-center text-center sm:text-left space-y-6 sm:space-y-0 sm:space-x-8">
      <img
        src={avatar}
        alt={author}
        className="w-24 h-24 rounded-full flex-shrink-0"
        width="96"
        height="96"
        loading="lazy"
        decoding="async"
      />
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">About the Author</h3>
        <p className="text-xl font-bold text-stone-900 dark:text-white">{author}</p>
        <p className="text-stone-600 dark:text-stone-300 mt-2">{bio}</p>
      </div>
    </div>
  );
};

export default React.memo(AuthorBio);