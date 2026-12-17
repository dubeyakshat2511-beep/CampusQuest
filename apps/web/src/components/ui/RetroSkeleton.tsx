import React from 'react';

export interface RetroSkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  ariaLabel?: string;
  children?: React.ReactNode;
}

export const RetroSkeleton: React.FC<RetroSkeletonProps> = ({
  className = '',
  width,
  height,
  ariaLabel = 'Loading content',
  children,
}) => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={ariaLabel}
      className={`retro-skeleton ${className}`.trim()}
      style={{ width, height }}
    >
      {children}
      <span className="sr-only">{ariaLabel}...</span>
    </div>
  );
};

export const SkeletonLine: React.FC<{ width?: string | number; height?: string | number; className?: string }> = ({
  width = '100%',
  height = 14,
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`retro-skeleton retro-skeleton--line ${className}`.trim()}
    style={{ width, height }}
  />
);

export const SkeletonBadge: React.FC<{ width?: string | number; className?: string }> = ({
  width = 72,
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`retro-skeleton retro-skeleton--badge ${className}`.trim()}
    style={{ width }}
  />
);

export const SkeletonAvatar: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`retro-skeleton retro-skeleton--avatar ${className}`.trim()}
    style={{ width: size, height: size }}
  />
);

export const SkeletonCard: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`retro-skeleton--card ${className}`.trim()}>
    {children}
  </div>
);

/* 1. Map View Preset */
export const MapSkeleton: React.FC = () => (
  <div role="status" aria-busy="true" aria-label="Loading map view" className="retro-state-wrap">
    <div className="retro-skeleton--map-canvas">
      <div className="nes-container is-rounded" style={{ background: '#fff', padding: '10px 14px' }}>
        <p style={{ margin: 0, fontSize: '0.75rem' }}>LOADING MAP DATA...</p>
      </div>
    </div>
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
      <SkeletonBadge width={90} />
      <SkeletonBadge width={110} />
      <SkeletonBadge width={80} />
    </div>
    <span className="sr-only">Loading map view...</span>
  </div>
);

/* 2. Eats View Preset */
export const EatsSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div role="status" aria-busy="true" aria-label="Loading food spots list" className="retro-state-wrap">
    {Array.from({ length: count }).map((_, idx) => (
      <SkeletonCard key={idx}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
          <SkeletonLine width="55%" height={18} />
          <SkeletonBadge width={64} />
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
          <SkeletonBadge width={80} />
          <SkeletonBadge width={60} />
        </div>
        <SkeletonLine width="85%" height={12} />
      </SkeletonCard>
    ))}
    <span className="sr-only">Loading food spots list...</span>
  </div>
);

/* 3. Profile View Preset */
export const ProfileSkeleton: React.FC = () => (
  <div role="status" aria-busy="true" aria-label="Loading profile information" className="retro-state-wrap">
    <SkeletonCard>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
        <SkeletonAvatar size={64} />
        <div style={{ flex: 1, minWidth: '160px' }}>
          <SkeletonLine width="50%" height={18} />
          <SkeletonLine width="35%" height={12} />
        </div>
      </div>
      <div style={{ marginBottom: '8px' }}>
        <SkeletonLine width="30%" height={12} />
        <div className="retro-skeleton-xp-bar">
          <div className="retro-skeleton-xp-fill" />
        </div>
      </div>
    </SkeletonCard>

    <div className="nes-container with-title" style={{ marginTop: '12px' }}>
      <p className="title" style={{ fontSize: '0.8rem' }}>Badges & Quests</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))', gap: '12px' }}>
        {Array.from({ length: 4 }).map((_, idx) => (
          <SkeletonAvatar key={idx} size={64} />
        ))}
      </div>
    </div>
    <span className="sr-only">Loading profile information...</span>
  </div>
);

/* 4. Leaderboard View Preset */
export const LeaderboardSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div role="status" aria-busy="true" aria-label="Loading leaderboard rankings" className="retro-state-wrap">
    <div className="nes-container with-title">
      <p className="title" style={{ fontSize: '0.8rem' }}>Leaderboard Rankings</p>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 0',
            borderBottom: idx < count - 1 ? '2px dashed #ccc' : 'none',
          }}
        >
          <SkeletonBadge width={40} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <SkeletonLine width="60%" height={14} />
          </div>
          <SkeletonBadge width={64} />
        </div>
      ))}
    </div>
    <span className="sr-only">Loading leaderboard rankings...</span>
  </div>
);
