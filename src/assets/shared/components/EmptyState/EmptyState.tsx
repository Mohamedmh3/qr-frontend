import React from 'react';
import { Button } from '@shared/components';
import './EmptyState.scss';

interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  icon, 
  title, 
  message, 
  actionLabel, 
  onAction 
}) => {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">{icon}</div>
      <h3 className="empty-state__title pixel-text">{title}</h3>
      <p className="empty-state__message">{message}</p>
      
      {actionLabel && onAction && (
        <Button 
          variant="primary"
          onClick={onAction}
          className="empty-state__action"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
