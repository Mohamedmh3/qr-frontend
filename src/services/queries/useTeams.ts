import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { teamService } from '@services/team.service';
import toast from 'react-hot-toast';
import { handleApiError } from '@services/api.service';

// Get all teams
export const useTeams = () => {
  return useQuery({
    queryKey: ['teams'],
    queryFn: teamService.getTeams,
  });
};

// Get single team with details
export const useTeam = (teamId: string | undefined) => {
  return useQuery({
    queryKey: ['team', teamId],
    queryFn: () => teamService.getTeam(teamId!),
    enabled: !!teamId,
  });
};

// Create team mutation
export const useCreateTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => teamService.createTeam(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team created successfully!');
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });
};

// Delete team mutation
export const useDeleteTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (teamId: string) => teamService.deleteTeam(teamId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      toast.success('Team deleted successfully');
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });
};

// Update team mutation
export const useUpdateTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ teamId, name }: { teamId: string; name: string }) =>
      teamService.updateTeam(teamId, name),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['teams'] });
      queryClient.invalidateQueries({ queryKey: ['team', variables.teamId] });
      toast.success('Team updated successfully');
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });
};
