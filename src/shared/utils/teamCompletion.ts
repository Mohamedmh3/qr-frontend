import type { Game, Result } from '@shared/types';

interface CompletionStatus {
  isComplete: boolean;
  hasPassed: boolean;
  totalGames: number;
  completedGames: number;
  passedGames: number;
  totalPoints: number;
}

/**
 * Check if team has completed all games and passed
 * Pass criteria: Points scored >= (max_points / 2) for EACH game
 */
export const checkTeamCompletion = (
  teamResults: Result[],
  allGames: Game[]
): CompletionStatus => {
  const totalGames = allGames.length;
  const playedGameIds = new Set(teamResults.map((r) => r.game));
  const completedGames = teamResults.length;

  // Check if all games are played
  const isComplete = allGames.every((game) => playedGameIds.has(game.game_id));

  // Check if each game has at least 50% score
  const passedGames = teamResults.filter((result) => {
    const game = allGames.find((g) => g.game_id === result.game);
    if (!game) return false;
    const passingScore = game.max_points / 2;
    return result.points_scored >= passingScore;
  }).length;

  const hasPassed = isComplete && passedGames === totalGames;

  // Calculate total points
  const totalPoints = teamResults.reduce(
    (sum, result) => sum + result.points_scored,
    0
  );

  return {
    isComplete,
    hasPassed,
    totalGames,
    completedGames,
    passedGames,
    totalPoints,
  };
};

/**
 * Get completion percentage
 */
export const getCompletionPercentage = (
  completedGames: number,
  totalGames: number
): number => {
  if (totalGames === 0) return 0;
  return Math.round((completedGames / totalGames) * 100);
};

/**
 * Check if a single result is passing
 */
export const isResultPassing = (pointsScored: number, maxPoints: number): boolean => {
  return pointsScored >= maxPoints / 2;
};
