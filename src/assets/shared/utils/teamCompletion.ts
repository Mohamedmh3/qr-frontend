import type { Game, Result } from '@shared/types';
import { isStaticGame } from '@utils/gameIcons';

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
  // Filter out static games from completion calculation
  const scoreableGames = allGames.filter((game) => !isStaticGame(game.game_id));
  const totalGames = scoreableGames.length;
  const playedGameIds = new Set(teamResults.map((r) => r.game));
  const completedGames = teamResults.length;

  // Check if all scoreable games are played
  const isComplete = scoreableGames.every((game) => playedGameIds.has(game.game_id));

  // Check if each game has at least 50% score
  const passedGames = teamResults.filter((result) => {
    const game = allGames.find((g) => g.game_id === result.game);
    if (!game || isStaticGame(game.game_id)) return false;
    const passingScore = game.max_points / 2;
    return result.points_scored >= passingScore;
  }).length;

  const hasPassed = isComplete && passedGames === totalGames;

  // Calculate total points (excluding static games)
  const totalPoints = teamResults.reduce(
    (sum, result) => {
      const game = allGames.find((g) => g.game_id === result.game);
      if (game && !isStaticGame(game.game_id)) {
        return sum + result.points_scored;
      }
      return sum;
    },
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
