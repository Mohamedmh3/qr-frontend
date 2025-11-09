import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation, PageHeader, Button, Input } from '@shared/components';
import { useAuthStore } from '@store/authStore';
import { teamService } from '@services/team.service';
import toast from 'react-hot-toast';
import './CreateTeamPage.scss';

const CreateTeamPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [teamName, setTeamName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!teamName.trim()) {
      toast.error('Please enter a team name');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await teamService.createTeam(teamName.trim());
      toast.success(`Team "${teamName}" created successfully!`);
      navigate('/teams');
    } catch (error: unknown) {
      const message = error && typeof error === 'object' && 'response' in error
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
        : undefined;
      toast.error(message || 'Failed to create team');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-team-page">
      <Navigation />
      
      <div className="container">
        <PageHeader
          title="Create New Team"
          subtitle="Start your journey by creating your team"
          icon="⚔️"
        />

        <div className="create-team-content minecraft-section">
          <div className="form-container">
            <div className="welcome-message">
              <h3 className="pixel-text">Welcome, {user?.name}!</h3>
              <p>Create your team and start competing in the Microbots challenge!</p>
            </div>

            <form onSubmit={handleSubmit} className="team-form">
              <div className="form-group">
                <label htmlFor="teamName" className="form-label">
                  Team Name
                </label>
                <Input
                  id="teamName"
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter your awesome team name..."
                  maxLength={50}
                  disabled={isSubmitting}
                />
                <span className="char-count">{teamName.length}/50</span>
              </div>

              <div className="form-tips">
                <h4>💡 Tips for a great team name:</h4>
                <ul>
                  <li>Make it memorable and unique</li>
                  <li>Keep it appropriate for all audiences</li>
                  <li>Show your team's personality!</li>
                </ul>
              </div>

              <div className="form-actions">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate('/teams')}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting || !teamName.trim()}
                  loading={isSubmitting}
                >
                  {isSubmitting ? 'Creating...' : 'Create Team'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTeamPage;
