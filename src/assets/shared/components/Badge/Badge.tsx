import React from 'react';
import './Badge.scss';

interface BadgeProps {
  text: string;
  variant?: 'success' | 'warning' | 'error' | 'info';
  icon?: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, variant = 'info', icon, className = '' }) => {
  return (
    <span className={`minecraft-badge minecraft-badge--${variant} ${className}`}>
      {icon && <span className="minecraft-badge__icon">{icon}</span>}
      <span className="minecraft-badge__text">{text}</span>
    </span>
  );
};

export default Badge;
