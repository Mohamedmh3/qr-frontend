import apiClient from './api.service';
import type { Game, Result } from '@shared/types';

export const gameService = {
  // Get all available games
  getGames: async (): Promise<Game[]> => {
    const response = await apiClient.get<{ games: Game[]; count: number }>('/games/');
    return response.data.games; // Extract games array from wrapper
  },

  // Get game by ID
  getGame: async (gameId: string): Promise<Game> => {
    const response = await apiClient.get<Game>(`/games/${gameId}/`);
    return response.data;
  },

  // Get results for a specific team
  getResults: async (teamId: string): Promise<Result[]> => {
    const response = await apiClient.get<{ results: Result[]; count: number }>(`/results/?team=${teamId}`);
    return response.data.results; // Extract results array from wrapper
  },

  // Create a new result
  createResult: async (data: { team: string; game: string; points_scored: number }): Promise<Result> => {
    const response = await apiClient.post<Result>('/results/', data);
    return response.data;
  },
};
