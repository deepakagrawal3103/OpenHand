import React from 'react';

type CommunityIconProps = {
  kind: 'marketplace' | 'giving' | 'repair';
  className?: string;
};

export const CommunityIcon: React.FC<CommunityIconProps> = ({ kind, className = 'h-6 w-6' }) => {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32" {...common}>
      {kind === 'marketplace' && (
        <>
          <path d="M5.5 8.5h21v17h-21z" />
          <path d="M5.5 12h21M10 8.5v17M22 8.5v17" />
          <path d="M13.5 16h5M13.5 20h5" />
        </>
      )}
      {kind === 'giving' && (
        <>
          <path d="M4.8 17.2h5.1l3.4 3.1c1.4 1.3 3.6 1.3 5 0l7.9-7.1a1.8 1.8 0 0 0-2.3-2.7l-5.4 4.6" />
          <path d="M4.8 14.1h6.6l3.7 3.1a2.1 2.1 0 0 0 2.7-3.2l-3.5-3H9.5" />
          <path d="M4.8 14.1v8.1M27.2 13.7v8.5" />
        </>
      )}
      {kind === 'repair' && (
        <>
          <path d="M19.5 7.1a7 7 0 0 0-8.4 8.4L5 21.6a2.7 2.7 0 0 0 3.8 3.8l6.1-6.1a7 7 0 0 0 8.4-8.4l-4 4-3.8-.8-.8-3.8z" />
          <path d="m6.8 23.2 2-2" />
        </>
      )}
    </svg>
  );
};
