import React from 'react';
import './Input.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`mc-input-group ${className}`}>
      {label && (
        <label htmlFor={inputId} className="mc-input-group__label">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`mc-input ${error ? 'mc-input--error' : ''}`}
        {...props}
      />
      {error && <span className="mc-input-group__error">{error}</span>}
      {!error && helperText && (
        <span className="mc-input-group__helper">{helperText}</span>
      )}
    </div>
  );
};

export default Input;
