import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { gameService } from '@services/game.service';
import toast from 'react-hot-toast';
import { handleApiError } from '@services/api.service';

// Get all games
export const useGames = () => {
  return useQuery({
    queryKey: ['games'],
    queryFn: gameService.getGames,
    staleTime: 10 * 60 * 1000, // 10 minutes - games don't change often
  });
};

// Get single game
export const useGame = (gameId: string | undefined) => {
  return useQuery({
    queryKey: ['game', gameId],
    queryFn: () => gameService.getGame(gameId!),
    enabled: !!gameId,
  });
};

// Get results for a team
export const useResults = (teamId: string | undefined) => {
  return useQuery({
    queryKey: ['results', teamId],
    queryFn: () => gameService.getResults(teamId!),
    enabled: !!teamId,
  });
};

// Create a result mutation
export const useCreateResult = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { team: string; game: string; points_scored: number }) =>
      gameService.createResult(data),
    onSuccess: (_, variables) => {
      // Invalidate both the team query and results query to refetch updated data
      queryClient.invalidateQueries({ queryKey: ['team', variables.team] });
      queryClient.invalidateQueries({ queryKey: ['results', variables.team] });
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Result submitted successfully!');
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });
};
