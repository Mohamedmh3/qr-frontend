import React from 'react';
import { Navigation, PageHeader, EmptyState, MinecraftLoader, Badge } from '@shared/components';
import { useGames } from '@services/queries/useGames';
import { getGameIcon, isStaticGame } from '@utils/gameIcons';
import type { Game } from '@shared/types';
import './GamesListPage.scss';


interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  if (!game || !game.game_id) {
    return null;
  }

  const passingScore = Math.ceil(game.max_points / 2);
  const isStatic = isStaticGame(game.game_id);
  const gameIcon = getGameIcon(game.game_id);
  
  return (
    <div className={`game-card ${isStatic ? 'game-card--static' : ''}`}>
      {/* Status Badge */}
      <Badge
        variant={isStatic ? 'info' : game.is_active ? 'success' : 'error'}
        text={isStatic ? 'Project' : game.is_active ? 'Active' : 'Inactive'}
        icon={isStatic ? '📁' : game.is_active ? '✅' : '🚫'}
        className="game-card__status"
      />
      
      {/* Game Icon */}
      <div className="game-card__icon">
        <img src={gameIcon} alt={game.game_name || 'Game'} onError={(e) => {
          // Fallback if icon fails to load
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }} />
      </div>
      
      {/* Game Name */}
      <h3 className="game-card__name pixel-text">{game.game_name || 'Unknown Game'}</h3>
      
      {/* Game Description */}
      {game.game_description && (
        <p className="game-card__description">{game.game_description}</p>
      )}
      
      {/* Game Stats - Only show for non-static games */}
      {!isStatic ? (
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
      ) : (
        <div className="game-card__static-info">
          <div className="static-badge">📁</div>
          <p className="static-message">This is a project, not a game. No score submission required.</p>
        </div>
      )}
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
          title="Available Games and Projects"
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
          title="Available Games and Projects"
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
                  <span className="stats-value">
                    {games.filter(g => !isStaticGame(g.game_id)).length}
                  </span>
                  <span className="stats-label">Total Games</span>
                </div>
              </div>
              
              <div className="stats-card">
                <span className="stats-icon">✅</span>
                <div className="stats-content">
                  <span className="stats-value">
                    {games.filter(g => g.is_active && !isStaticGame(g.game_id)).length}
                  </span>
                  <span className="stats-label">Active Games</span>
                </div>
              </div>
              
              <div className="stats-card">
                <span className="stats-icon">📁</span>
                <div className="stats-content">
                  <span className="stats-value">
                    {games.filter(g => isStaticGame(g.game_id)).length}
                  </span>
                  <span className="stats-label">Total Projects</span>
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
