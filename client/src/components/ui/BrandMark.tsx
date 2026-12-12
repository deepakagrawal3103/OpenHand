import React from 'react';

type BrandMarkProps = {
  className?: string;
  tone?: 'light' | 'dark';
};

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-9 w-9', tone = 'light' }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="1" y="1" width="38" height="38" rx="11" fill={tone === 'light' ? '#35664D' : '#F5F2EC'} />
    <path
      d="M12.2 23.4v-7.1a1.65 1.65 0 0 1 3.3 0v4.1-7.2a1.65 1.65 0 0 1 3.3 0v7-5.8a1.65 1.65 0 0 1 3.3 0v6-4.1a1.65 1.65 0 0 1 3.3 0v6.3l1.4-1a1.7 1.7 0 0 1 2.3.3c.6.7.5 1.8-.2 2.4l-5.7 5a6.3 6.3 0 0 1-8 .2l-2.9-2.2a6.1 6.1 0 0 1-2.4-4.9Z"
      stroke={tone === 'light' ? '#F5F2EC' : '#35664D'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.3 25.4 8.5 27a1.5 1.5 0 0 0-.1 2.2l1 1a1.5 1.5 0 0 0 2.1 0l1.1-1"
      stroke={tone === 'light' ? '#F5F2EC' : '#35664D'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
