import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Trophy, Target, Award, X, TrendingUp, CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react';
import { Navigation, PageHeader, Button, Badge, MinecraftLoader, EmptyState } from '@shared/components';
import { useTeam } from '@services/queries/useTeams';
import { useGames } from '@services/queries/useGames';
import { checkTeamCompletion, isResultPassing } from '@shared/utils/teamCompletion';
import { isStaticGame } from '@utils/gameIcons';
import './TeamDetailsPage.scss';

const TeamDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { teamId } = useParams<{ teamId: string }>();
  const { data: team, isLoading: teamLoading, refetch: refetchTeam } = useTeam(teamId);
  const { data: games, isLoading: gamesLoading } = useGames();
  const [showResultModal, setShowResultModal] = useState(false);

  // Auto-refetch team data every 5 seconds to pick up new results
  React.useEffect(() => {
    const interval = setInterval(() => {
      refetchTeam();
    }, 5000); // Refetch every 5 seconds

    return () => clearInterval(interval);
  }, [refetchTeam]);

  const isLoading = teamLoading || gamesLoading;

  if (isLoading) {
    return (
      <div className="team-details-page">
        <Navigation />
        <div className="container">
          <MinecraftLoader text="Loading team details..." />
        </div>
      </div>
    );
  }

  if (!team || !games) {
    return (
      <div className="team-details-page">
        <Navigation />
        <div className="container">
          <EmptyState
            icon="❌"
            title="Team Not Found"
            message="The team you're looking for doesn't exist or has been removed."
          />
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <Button variant="primary" onClick={() => navigate('/teams')}>
              <ArrowLeft size={20} />
              Back to Teams
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const results = team.results || [];
  const completionStatus = checkTeamCompletion(results, games);
  const {
    isComplete,
    hasPassed,
    totalGames,
    completedGames,
    passedGames,
    totalPoints,
  } = completionStatus;

  const completionPercentage = totalGames > 0
    ? Math.round((completedGames / totalGames) * 100)
    : 0;

  // Create a map of game results for easy lookup
  const resultsMap = new Map(results.map((r) => [r.game, r]));

  return (
    <div className="team-details-page">
      <Navigation />

      <div className="container">
        <PageHeader
          title={team.team_name}
          subtitle="Track your team's progress and game results"
          icon="🎮"
          actions={
            <>
              <Button variant="secondary" onClick={() => navigate('/teams')}>
                <ArrowLeft size={20} />
                <span>Back</span>
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => refetchTeam()}
                title="Refresh team data"
              >
                <RefreshCw size={20} />
                <span>Refresh</span>
              </Button>
              {isComplete && (
                <Button
                  variant={hasPassed ? 'success' : 'warning'}
                  onClick={() => setShowResultModal(true)}
                >
                  <Award size={20} />
                  <span>Show Result</span>
                </Button>
              )}
            </>
          }
        />

        {/* Stats Overview */}
        <div className="stats-overview">
          <div className="stat-card">
            <div className="stat-icon">
              <Trophy size={32} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{totalPoints}</span>
              <span className="stat-label">Total Points</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Target size={32} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{completedGames}/{totalGames}</span>
              <span className="stat-label">Games Completed</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <CheckCircle size={32} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{passedGames}/{totalGames}</span>
              <span className="stat-label">Games Passed</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <TrendingUp size={32} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{completionPercentage}%</span>
              <span className="stat-label">Completion</span>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="progress-section minecraft-section">
          <h3 className="pixel-text">Overall Status</h3>
          
          <div className="progress-bar-container">
            <div className="progress-info">
              <span>Progress: {completionPercentage}%</span>
              <span>{completedGames} of {totalGames} games completed</span>
            </div>
            <div className="progress-bar">
              <div
                className={`progress-fill ${hasPassed ? 'success' : completedGames > 0 ? 'warning' : 'info'}`}
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          <div className="status-badges">
            <div className="status-badge-item">
              <span className="status-label">All Games Completed:</span>
              <Badge
                variant={isComplete ? 'success' : 'warning'}
                text={isComplete ? 'Complete' : 'In Progress'}
                icon={isComplete ? '✅' : '⏳'}
              />
            </div>
            <div className="status-badge-item">
              <span className="status-label">All Games Passed:</span>
              <Badge
                variant={hasPassed ? 'success' : 'error'}
                text={hasPassed ? 'All Passed' : `${passedGames}/${totalGames} Passed`}
                icon={hasPassed ? '🏆' : '📊'}
              />
            </div>
          </div>
        </div>

        {/* Games Section */}
        <div className="games-section">
          <h2 className="section-title pixel-text">Game Results</h2>

          {games.length === 0 ? (
            <EmptyState
              icon="🎮"
              title="No Games Available"
              message="No games have been added yet. Check back later!"
            />
          ) : (
            <div className="games-grid responsive-grid grid-3">
              {games.map((game) => {
                const isStatic = isStaticGame(game.game_id);
                const result = resultsMap.get(game.game_id);
                const hasPlayed = !!result;
                const passed = result
                  ? isResultPassing(result.points_scored, game.max_points)
                  : false;
                const scorePercentage = result
                  ? Math.round((result.points_scored / game.max_points) * 100)
                  : 0;

                return (
                  <div
                    key={game.game_id}
                    className={`game-result-card ${
                      isStatic
                        ? 'static'
                        : hasPlayed
                          ? passed
                            ? 'passed'
                            : 'failed'
                          : 'pending'
                    }`}
                  >
                    {/* Game Header */}
                    <div className="game-result-header">
                      <div className="game-icon">
                        {isStatic ? '📁' : hasPlayed ? (passed ? '✅' : '❌') : '⏳'}
                      </div>
                      <h3 className="game-name pixel-text">{game.game_name}</h3>
                      <Badge
                        variant={
                          isStatic
                            ? 'info'
                            : hasPlayed
                              ? passed
                                ? 'success'
                                : 'error'
                              : 'warning'
                        }
                        text={
                          isStatic
                            ? 'Project'
                            : hasPlayed
                              ? passed
                                ? 'Passed'
                                : 'Failed'
                              : 'Pending'
                        }
                      />
                    </div>

                    {/* Game Description */}
                    {game.game_description && (
                      <p className="game-description">{game.game_description}</p>
                    )}

                    {/* Static Game Info */}
                    {isStatic ? (
                      <div className="static-game-message">
                        <div className="info-icon">📁</div>
                        <p>This is a project, not a game. No score submission required.</p>
                      </div>
                    ) : (
                      <>
                        {/* Game Stats */}
                        <div className="game-stats">
                          <div className="stat-item">
                            <span className="stat-label">Max Points</span>
                            <span className="stat-value">{game.max_points}</span>
                          </div>
                          <div className="stat-item">
                            <span className="stat-label">Pass Required</span>
                            <span className="stat-value">{Math.ceil(game.max_points / 2)}</span>
                          </div>
                        </div>

                        {/* Result Info */}
                        {hasPlayed && result ? (
                          <>
                            <div className="score-display">
                              <span className="score-label">Your Score</span>
                              <span className="score-value pixel-text">
                                {result.points_scored} / {game.max_points}
                              </span>
                            </div>

                            <div className="progress-bar-wrapper">
                              <div className="progress-bar">
                                <div
                                  className={`progress-fill ${passed ? 'success' : 'error'}`}
                                  style={{ width: `${scorePercentage}%` }}
                                />
                              </div>
                              <span className="progress-percentage">{scorePercentage}%</span>
                            </div>

                            <div className="played-date">
                              <Clock size={14} />
                              <span>{new Date(result.played_at).toLocaleString()}</span>
                            </div>
                          </>
                        ) : (
                          <div className="pending-message">
                            <XCircle size={20} />
                            <p>Not yet completed</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Result Modal */}
      {showResultModal && (
        <div className="modal-overlay" onClick={() => setShowResultModal(false)}>
          <div
            className={`result-modal ${hasPassed ? 'success' : 'warning'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowResultModal(false)}
            >
              <X size={24} />
            </button>

            <div className="modal-icon">
              {hasPassed ? '🏆' : '💪'}
            </div>

            <h2 className="modal-title pixel-text">
              {hasPassed ? 'Achievement Unlocked!' : 'Keep Trying!'}
            </h2>

            <p className="modal-message">
              {hasPassed
                ? `Congratulations! You've successfully completed all ${totalGames} games with a passing score!`
                : `You've completed all games, but ${totalGames - passedGames} game(s) need a better score. Keep practicing!`}
            </p>

            <div className="modal-stats">
              <div className="modal-stat">
                <span className="stat-label">Total Points</span>
                <span className="stat-value">{totalPoints}</span>
              </div>
              <div className="modal-stat">
                <span className="stat-label">Games Passed</span>
                <span className="stat-value">
                  {passedGames}/{totalGames}
                </span>
              </div>
              <div className="modal-stat">
                <span className="stat-label">Success Rate</span>
                <span className="stat-value">
                  {Math.round((passedGames / totalGames) * 100)}%
                </span>
              </div>
            </div>

            {hasPassed ? (
              <div className="modal-congrats">
                <p>🎉 You are a Microbots Champion! 🎉</p>
              </div>
            ) : (
              <div className="modal-encourage">
                <p>You're almost there! Replay the games to improve your scores.</p>
              </div>
            )}

            <Button
              variant={hasPassed ? 'success' : 'warning'}
              fullWidth
              onClick={() => setShowResultModal(false)}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamDetailsPage;
