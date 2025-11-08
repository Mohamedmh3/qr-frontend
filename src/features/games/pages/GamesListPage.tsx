import React from 'react';
import { Navigation, PageHeader, EmptyState, MinecraftLoader, Badge } from '@shared/components';
import { useGames } from '@services/queries/useGames';
import type { Game } from '@shared/types';
import './GamesListPage.scss';

const getGameIcon = (gameName: string): string => {
  const iconMap: Record<string, string> = {
    'Basketball': '🏀',
    'Soccer': '⚽',
    'Football': '🏈',
    'Chess': '♟️',
    'Archery': '🎯',
    'Racing': '🏎️',
    'Swimming': '🏊',
    'Puzzle': '🧩',
    'Quiz': '🧠',
    'Tennis': '🎾',
    'Volleyball': '🏐',
    'Baseball': '⚾',
    'Golf': '⛳',
    'Bowling': '🎳',
    'Darts': '🎯',
    'Pool': '🎱',
  };
  
  // Try to match partial names
  for (const [key, icon] of Object.entries(iconMap)) {
    if (gameName.toLowerCase().includes(key.toLowerCase())) {
      return icon;
    }
  }
  
  return '🎮'; // Default game icon
};

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const passingScore = Math.ceil(game.max_points / 2);
  
  return (
    <div className="game-card">
      {/* Status Badge */}
      <Badge
        variant={game.is_active ? 'success' : 'error'}
        text={game.is_active ? 'Active' : 'Inactive'}
        icon={game.is_active ? '✅' : '🚫'}
        className="game-card__status"
      />
      
      {/* Game Icon */}
      <div className="game-card__icon">
        {getGameIcon(game.game_name)}
      </div>
      
      {/* Game Name */}
      <h3 className="game-card__name pixel-text">{game.game_name}</h3>
      
      {/* Game Description */}
      {game.game_description && (
        <p className="game-card__description">{game.game_description}</p>
      )}
      
      {/* Game Stats */}
      <div className="game-card__stats">
        <div className="stat">
          <span className="stat-label">Max Points</span>
          <span className="stat-value">{game.max_points}</span>
        </div>
        
        <div className="stat">
          <span className="stat-label">Pass Score</span>
          <span className="stat-value">{passingScore}</span>
        </div>
        
        <div className="stat">
          <span className="stat-label">Total Plays</span>
          <span className="stat-value">{game.total_plays || 0}</span>
        </div>
      </div>
    </div>
  );
};

const GamesListPage: React.FC = () => {
  const { data: games, isLoading, error } = useGames();

  if (isLoading) {
    return (
      <div className="games-page">
        <Navigation />
        <div className="container">
          <MinecraftLoader text="Loading games..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="games-page">
        <Navigation />
        <div className="container">
          <PageHeader
            title="Available Games"
            subtitle="Choose your challenges"
            icon="🎮"
          />
          <EmptyState
            icon="❌"
            title="Error Loading Games"
            message="We couldn't load the games. Please try again later."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="games-page">
      <Navigation />
      
      <div className="container">
        <PageHeader
          title="Available Games"
          subtitle="Choose your challenges and prove your skills"
          icon="🎮"
        />

        {!games || games.length === 0 ? (
          <EmptyState
            icon="🎮"
            title="No Games Available"
            message="There are currently no games available. Check back soon!"
          />
        ) : (
          <>
            <div className="games-stats minecraft-section">
              <div className="stats-card">
                <span className="stats-icon">🎯</span>
                <div className="stats-content">
                  <span className="stats-value">{games.length}</span>
                  <span className="stats-label">Total Games</span>
                </div>
              </div>
              
              <div className="stats-card">
                <span className="stats-icon">✅</span>
                <div className="stats-content">
                  <span className="stats-value">
                    {games.filter(g => g.is_active).length}
                  </span>
                  <span className="stats-label">Active Games</span>
                </div>
              </div>
              
              <div className="stats-card">
                <span className="stats-icon">🏆</span>
                <div className="stats-content">
                  <span className="stats-value">
                    {games.reduce((sum, g) => sum + (g.total_plays || 0), 0)}
                  </span>
                  <span className="stats-label">Total Plays</span>
                </div>
              </div>
            </div>

            <div className="games-grid responsive-grid grid-3">
              {games.map((game) => (
                <GameCard key={game.game_id} game={game} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GamesListPage;
