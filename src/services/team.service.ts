import apiClient from './api.service';
import type { Team, TeamWithResults } from '@shared/types';

export const teamService = {
  // Get all teams for current user
  getTeams: async (): Promise<Team[]> => {
    const response = await apiClient.get<{ teams: Team[]; count: number }>('/teams/');
    return response.data.teams; // Extract teams array from wrapper
  },

  // Get single team with details
  getTeam: async (teamId: string): Promise<TeamWithResults> => {
    interface TeamApiResponse extends Omit<TeamWithResults, 'results'> {
      game_results?: TeamWithResults['results'];
    }
    const response = await apiClient.get<TeamApiResponse>(`/teams/${teamId}/`);
    // Map game_results from API to results for frontend
    const teamData = response.data;
    return {
      ...teamData,
      results: teamData.game_results || [], // Map game_results to results
    };
  },

  // Create a new team
  createTeam: async (name: string): Promise<Team> => {
    const response = await apiClient.post<Team>('/teams/', { team_name: name });
    return response.data;
  },

  // Update team name
  updateTeam: async (teamId: string, name: string): Promise<Team> => {
    const response = await apiClient.put<Team>(`/teams/${teamId}/`, { team_name: name });
    return response.data;
  },

  // Delete a team
  deleteTeam: async (teamId: string): Promise<void> => {
    await apiClient.delete(`/teams/${teamId}/`);
  },
};
