import React from 'react';
import './MinecraftLoader.scss';

interface MinecraftLoaderProps {
  text?: string;
}

const MinecraftLoader: React.FC<MinecraftLoaderProps> = ({ text = 'Loading...' }) => {
  return (
    <div className="minecraft-loader">
      <div className="minecraft-loader__blocks">
        <div className="minecraft-loader__block minecraft-loader__block--1"></div>
        <div className="minecraft-loader__block minecraft-loader__block--2"></div>
        <div className="minecraft-loader__block minecraft-loader__block--3"></div>
      </div>
      <p className="minecraft-loader__text pixel-text">{text}</p>
    </div>
  );
};

export default MinecraftLoader;
