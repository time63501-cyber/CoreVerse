import React from 'react';

interface AuthorAvatarProps {
  size?: number; // px
  className?: string;
  alt?: string;
  src?: string; // optional override
}

const AuthorAvatar: React.FC<AuthorAvatarProps> = ({ size = 36, className = '', alt = 'Author avatar', src }) => {
  const finalSrc = src || '/images/avatar-abstract.svg';
  const s = Math.max(24, size);
  return (
    <img
      src={finalSrc}
      alt={alt}
      width={s}
      height={s}
      loading="lazy"
      decoding="async"
      className={`rounded-full ${className}`}
      style={{ width: s, height: s, objectFit: 'cover' }}
    />
  );
};

export default AuthorAvatar;
