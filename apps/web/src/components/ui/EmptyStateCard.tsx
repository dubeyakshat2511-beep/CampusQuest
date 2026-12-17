import React from 'react';

export interface EmptyStateCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'default' | 'dark' | 'primary';
  className?: string;
}

export const EmptyStateCard: React.FC<EmptyStateCardProps> = ({
  icon = '👾',
  title,
  description,
  actionLabel,
  onAction,
  variant = 'default',
  className = '',
}) => {
  const variantClass = variant === 'dark' ? 'is-dark' : '';
  const btnClass = variant === 'primary' ? 'is-primary' : '';

  return (
    <div className={`nes-container retro-empty-state retro-state-wrap ${variantClass} ${className}`.trim()}>
      <span className="retro-empty-state__icon" aria-hidden="true">
        {icon}
      </span>
      <h3 className="retro-empty-state__title">{title}</h3>
      <p className="retro-empty-state__desc">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className={`nes-btn ${btnClass}`.trim()} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

interface PresetEmptyProps {
  onAction?: () => void;
  className?: string;
}

/* 1. Map Empty State */
export const MapEmptyState: React.FC<PresetEmptyProps> = ({ onAction, className }) => (
  <EmptyStateCard
    icon="🗺️"
    title="No Map Pins Match"
    description="No IIITA campus locations match your active filters. Try clearing them to reveal hidden quests."
    actionLabel="Reset Filters"
    onAction={onAction}
    variant="primary"
    className={className}
  />
);

/* 2. Eats Empty State */
export const EatsEmptyState: React.FC<PresetEmptyProps> = ({ onAction, className }) => (
  <EmptyStateCard
    icon="🍜"
    title="No Food Spots Found"
    description="Nothing around Jhalwa matches your current search. Check another category or reset your filters."
    actionLabel="Show All Spots"
    onAction={onAction}
    variant="primary"
    className={className}
  />
);

/* 3. Profile Empty State */
export const ProfileEmptyState: React.FC<PresetEmptyProps> = ({ onAction, className }) => (
  <EmptyStateCard
    icon="🛡️"
    title="No Quests or Badges Yet"
    description="Your CampusQuest log is empty! Explore the IIITA map and complete your first quest to earn XP."
    actionLabel="Explore Map"
    onAction={onAction}
    variant="primary"
    className={className}
  />
);

/* 4. Leaderboard Empty State */
export const LeaderboardEmptyState: React.FC<PresetEmptyProps> = ({ onAction, className }) => (
  <EmptyStateCard
    icon="🏆"
    title="No Leaderboard Rankings"
    description="No players have scored XP for this season yet. Claim the first spot on the campus board!"
    actionLabel="Retry"
    onAction={onAction}
    className={className}
  />
);
