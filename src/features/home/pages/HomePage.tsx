import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Users, PlusSquare } from 'lucide-react';
import { Navigation, Button } from '@shared/components';
import { useAuthStore } from '@store/authStore';
import logo from '@assets/logo.png';
import './HomePage.scss';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleCreateTeam = () => {
    if (isAuthenticated) {
      navigate('/teams/create');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="home-page">
      <Navigation />

      {/* Hero Section */}
      <section className="hero-section">
        {/* Animated Background */}
        <div className="hero-background">
          <div className="minecraft-particles"></div>
        </div>
        
        {/* Hero Content */}
        <div className="hero-content">
          {/* Animated Logo */}
          <div className="hero-logo-container">
            <img 
              src={logo} 
              alt="Microbots Logo" 
              className="hero-logo"
            />
            <div className="logo-glow"></div>
          </div>
          
          {/* Title */}
          <h1 className="hero-title pixel-text">
            <span className="title-icon">⛏️</span>
            MICROBOTS 2025
            <span className="title-icon">⛏️</span>
          </h1>
          
          {/* Subtitle */}
          <p className="hero-subtitle">
            The Ultimate Team Challenge Event
          </p>
          
          {/* Description */}
          <p className="hero-description">
            Build your team, conquer challenges, and become a legend!
          </p>
          
          {/* CTA Buttons */}
          <div className="hero-cta">
            <Button
              variant="primary"
              onClick={handleCreateTeam}
              className="hero-btn"
            >
              <span className="btn-icon">⚔️</span>
              Create Your Team
            </Button>
            
            <Button
              variant="secondary"
              onClick={() => navigate('/games')}
              className="hero-btn"
            >
              <span className="btn-icon">🎮</span>
              View Games
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="mouse-icon"></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      <div className="container">
        {/* Event Overview Section */}
        <section className="event-overview minecraft-section">
          <div className="section-header">
            <h2 className="section-title pixel-text">
              <span className="title-decoration">═══</span>
              What is Microbots?
              <span className="title-decoration">═══</span>
            </h2>
          </div>
          
          <div className="overview-grid responsive-grid grid-4">
            <div className="overview-card">
              <div className="card-icon">🎮</div>
              <h3>Epic Challenges</h3>
              <p>Test your skills across multiple game stations</p>
            </div>
            
            <div className="overview-card">
              <div className="card-icon">👥</div>
              <h3>Team Up</h3>
              <p>Create and manage your own team</p>
            </div>
            
            <div className="overview-card">
              <div className="card-icon">🏆</div>
              <h3>Compete & Win</h3>
              <p>Score points and climb the leaderboard</p>
            </div>
            
            <div className="overview-card">
              <div className="card-icon">⭐</div>
              <h3>Achieve Glory</h3>
              <p>Complete all challenges to become a champion</p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="how-it-works minecraft-section">
          <h2 className="section-title pixel-text">How to Play</h2>
          
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Register & Login</h3>
                <p>Create your account and get your unique QR code</p>
              </div>
              <div className="step-arrow">→</div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Create a Team</h3>
                <p>Form your squad and give it an awesome name</p>
              </div>
              <div className="step-arrow">→</div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Play Games</h3>
                <p>Visit game stations and record your scores</p>
              </div>
              <div className="step-arrow">→</div>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Win!</h3>
                <p>Complete all challenges and claim victory</p>
              </div>
            </div>
          </div>
        </section>

        {/* Rules Section */}
        <section className="rules-section minecraft-section">
          <h2 className="section-title pixel-text">Game Rules</h2>
          
          <div className="rules-grid responsive-grid grid-3">
            <div className="rule-card">
              <div className="rule-icon">✅</div>
              <h3>Complete All Games</h3>
              <p>You must play every available game to qualify for completion</p>
            </div>
            
            <div className="rule-card">
              <div className="rule-icon">⚡</div>
              <h3>Score 50% or More</h3>
              <p>Achieve at least half the maximum points in each game</p>
            </div>
            
            <div className="rule-card">
              <div className="rule-icon">🎯</div>
              <h3>Track Your Progress</h3>
              <p>View your team's results and see if you pass or fail</p>
            </div>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section className="cta-section minecraft-section">
          <div className="cta-container">
            <h2 className="cta-title pixel-text">Ready to Start?</h2>
            <p className="cta-description">
              Join the adventure and prove your team's worth!
            </p>
            
            <div className="cta-buttons">
              <Button
                variant="primary"
                onClick={() => navigate('/teams/create')}
                className="cta-btn"
              >
                <PlusSquare size={24} />
                <span>Create Your Team</span>
              </Button>
              
              <Button
                variant="secondary"
                onClick={() => navigate('/games')}
                className="cta-btn"
              >
                <Gamepad2 size={24} />
                <span>View Games</span>
              </Button>
              
              <Button
                variant="success"
                onClick={() => navigate('/teams')}
                className="cta-btn"
              >
                <Users size={24} />
                <span>My Teams</span>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
