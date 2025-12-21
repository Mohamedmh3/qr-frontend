import React from 'react';
import './ProgressBar.scss';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  color?: 'emerald' | 'gold' | 'blue' | 'cyan';
  showPercentage?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  label,
  color = 'emerald',
  showPercentage = true,
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="mc-progress">
      {(label || showPercentage) && (
        <div className="mc-progress__header">
          {label && <span className="mc-progress__label">{label}</span>}
          {showPercentage && (
            <span className="mc-progress__percentage">{clampedProgress}%</span>
          )}
        </div>
      )}
      <div className={`mc-progress__bar mc-progress__bar--${color}`}>
        <div
          className="mc-progress__fill"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
