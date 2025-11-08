import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusSquare, Trash2, Users, Trophy, Calendar, Target } from 'lucide-react';
import { Navigation, PageHeader, EmptyState, MinecraftLoader, Button, Badge } from '@shared/components';
import { useTeams, useDeleteTeam } from '@services/queries/useTeams';
import toast from 'react-hot-toast';
import './TeamsListPage.scss';

const TeamsListPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: teams, isLoading } = useTeams();
  const deleteTeamMutation = useDeleteTeam();


  const handleDeleteTeam = (teamId: string, teamName: string) => {
    if (window.confirm(`Are you sure you want to delete "${teamName}"? This action cannot be undone.`)) {
      deleteTeamMutation.mutate(teamId, {
        onSuccess: () => {
          toast.success('Team deleted successfully');
        },
        onError: () => {
          toast.error('Failed to delete team');
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="teams-page">
        <Navigation />
        <div className="container">
          <MinecraftLoader text="Loading your teams..." />
        </div>
      </div>
    );
  }

  const hasTeams = teams && teams.length > 0;

  return (
    <div className="teams-page">
      <Navigation />

      <div className="container">
        <PageHeader
          title="My Teams"
          subtitle="Manage your teams and track their progress"
          icon="👥"
          actions={
            <Button
              variant="primary"
              onClick={() => navigate('/teams/create')}
            >
              <PlusSquare size={20} />
              <span>Create Team</span>
            </Button>
          }
        />

        {!hasTeams ? (
          <>
            <EmptyState
              icon="🎮"
              title="No Teams Yet!"
              message="Create your first team to start participating in games and challenges."
            />
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <Button
                variant="primary"
                onClick={() => navigate('/teams/create')}
              >
                <PlusSquare size={20} />
                Create Your First Team
              </Button>
            </div>
          </>
        ) : (
          <>
            {/* Teams Stats */}
            <div className="teams-stats minecraft-section">
              <div className="stat-card">
                <div className="stat-icon">
                  <Users size={32} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">{teams.length}</span>
                  <span className="stat-label">Total Teams</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <Trophy size={32} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">
                    {teams.filter(t => t.total_games && t.total_games > 0).length}
                  </span>
                  <span className="stat-label">Active Teams</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">
                  <Target size={32} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">
                    {teams.reduce((sum, t) => sum + (t.total_games || 0), 0)}
                  </span>
                  <span className="stat-label">Games Played</span>
                </div>
              </div>
            </div>

            {/* Teams Grid */}
            <div className="teams-grid responsive-grid grid-3">
              {teams.map((team) => (
                <div key={team.team_id} className="team-card">
                  <div className="team-card__header">
                    <div className="team-icon">🎮</div>
                    <h3 className="team-name pixel-text">{team.team_name}</h3>
                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTeam(team.team_id, team.team_name);
                      }}
                      aria-label="Delete team"
                      title="Delete team"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="team-card__body">
                    <div className="team-info">
                      <div className="info-item">
                        <Calendar size={16} />
                        <span>Created {new Date(team.created_at).toLocaleDateString()}</span>
                      </div>
                      <div className="info-item">
                        <Target size={16} />
                        <span>{team.total_games || 0} Games Played</span>
                      </div>
                    </div>

                    <div className="team-status">
                      {team.total_games && team.total_games > 0 ? (
                        <Badge variant="success" text="Active" icon="✅" />
                      ) : (
                        <Badge variant="warning" text="New" icon="⭐" />
                      )}
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => navigate(`/teams/${team.team_id}`)}
                    className="view-btn"
                  >
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TeamsListPage;
