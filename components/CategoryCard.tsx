import React from 'react';

interface CategoryCardProps {
  name: string;
  imageUrl: string;
  postCount: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ name, imageUrl, postCount }) => {
  return (
    <a href={`#/category/${encodeURIComponent(name)}`} className="group relative block rounded-lg overflow-hidden no-underline aspect-w-4 aspect-h-5">
      <img
        src={imageUrl}
        alt={name}
        loading="lazy"
        decoding="async"
        width="400"
        height="500"
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-4 text-center">
        <h3 className="text-2xl font-bold text-white">{name}</h3>
        <p className="text-sm text-stone-300 mt-1">{postCount} {postCount === 1 ? 'Article' : 'Articles'}</p>
      </div>
    </a>
  );
};

export default React.memo(CategoryCard);