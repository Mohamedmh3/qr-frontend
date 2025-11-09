import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFoundPage.scss';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <div className="error-code">404</div>
        <h1 className="error-title">Page Not Found</h1>
        <p className="error-message">
          Oops! The page you're looking for has wandered off into the void.
        </p>
        <div className="error-actions">
          <button 
            className="minecraft-button primary"
            onClick={() => navigate('/')}
          >
            Return Home
          </button>
          <button 
            className="minecraft-button secondary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
        <div className="minecraft-blocks">
          <div className="block"></div>
          <div className="block"></div>
          <div className="block"></div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
