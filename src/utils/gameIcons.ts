// Game icon mapping
import fourWins from '@assets/games/four-wins.svg';
import ticTacToe from '@assets/games/tic-tac-toe.svg';
import rockPaperScissors from '@assets/games/rock-paper-scissors.svg';
import pathPuzzle from '@assets/games/path-puzzle.svg';
import drone from '@assets/games/drone.svg';
import cncMaze from '@assets/games/cnc-maze.svg';
import mysteryBox from '@assets/games/mystery-box.svg';
import memoryTest from '@assets/games/memory-test.svg';
import klotskiPuzzle from '@assets/games/klotski-puzzle.svg';
import hmkFeud from '@assets/games/hmk-feud.svg';
import superHamkiBros from '@assets/games/super-hamki-bros.svg';
import run from '@assets/games/run.svg';
import eyes from '@assets/games/eyes.svg';
import webScoring from '@assets/games/web-scoring.svg';

export const gameIcons: Record<string, string> = {
  'GAME-0001': fourWins,
  'GAME-0002': ticTacToe,
  'GAME-0003': rockPaperScissors,
  'GAME-0004': pathPuzzle,
  'GAME-0005': drone,
  'GAME-0006': cncMaze,
  'GAME-0007': mysteryBox,
  'GAME-0008': memoryTest,
  'GAME-0009': klotskiPuzzle,
  'GAME-0010': hmkFeud,
  'GAME-0011': superHamkiBros,
  'GAME-0012': run,
  'GAME-0013': eyes,
  'GAME-0014': webScoring,
};

/**
 * Get the icon path for a game by its ID
 * @param gameId - The game ID (e.g., 'GAME-0001')
 * @returns The icon path or a default placeholder
 */
export const getGameIcon = (gameId: string): string => {
  return gameIcons[gameId] || fourWins; // Default to four-wins if not found
};

/**
 * Game icon names for reference
 */
export const gameIconNames = {
  'GAME-0001': 'Four Wins',
  'GAME-0002': 'Tic Tac Toe',
  'GAME-0003': 'Rock Paper Scissors',
  'GAME-0004': 'Path Puzzle',
  'GAME-0005': 'Drone',
  'GAME-0006': 'CNC Maze',
  'GAME-0007': 'Mystery Puzzle Box',
  'GAME-0008': 'Memory Test',
  'GAME-0009': 'Klotski Puzzle',
  'GAME-0010': 'Hmk Feud',
  'GAME-0011': 'Super Hamki Bros',
  'GAME-0012': 'Run',
  'GAME-0013': 'Eyes',
  'GAME-0014': 'Web Scoring System',
} as const;

/**
 * Static games that don't require score submission
 * These are informational/display-only games (projects)
 */
export const STATIC_GAMES: readonly string[] = ['GAME-0013', 'GAME-0014',"GAME-0005"];

/**
 * Check if a game is static (no score submission)
 */
export const isStaticGame = (gameId: string | undefined | null): boolean => {
  if (!gameId) return false;
  return STATIC_GAMES.includes(gameId);
};
