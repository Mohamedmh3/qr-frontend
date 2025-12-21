import React from 'react';
import './Loading.scss';

interface LoadingProps {
  fullScreen?: boolean;
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ fullScreen = false, message }) => {
  const content = (
    <div className="mc-loading">
      <div className="mc-loading__spinner" />
      {message && <p className="mc-loading__message">{message}</p>}
    </div>
  );

  if (fullScreen) {
    return <div className="mc-loading-screen">{content}</div>;
  }

  return content;
};

export default Loading;
