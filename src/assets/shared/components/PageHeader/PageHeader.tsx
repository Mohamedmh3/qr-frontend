import React from 'react';
import './PageHeader.scss';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
  actions?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, icon, actions }) => {
  return (
    <div className="page-header">
      <div className="page-header__border" />
      
      <div className="page-header__content">
        <div className="page-header__text">
          {icon && <span className="page-header__icon">{icon}</span>}
          <div>
            <h1 className="page-header__title pixel-text">{title}</h1>
            {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
          </div>
        </div>
        
        {actions && (
          <div className="page-header__actions">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
