import React, { useState } from 'react';
import { Navigation, PageHeader } from '@shared/components';
import { useGames } from '@services/queries/useGames';
import './AboutPage.scss';

const AboutPage: React.FC = () => {
  const { data: games } = useGames();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: 'How do I create a team?',
      answer: 'Navigate to "Create Team" from the menu or home page, enter your team name, and submit. You can manage multiple teams!'
    },
    {
      question: "What happens if I don't score 50% in a game?",
      answer: "You'll fail that particular game. To pass overall, you need to achieve at least 50% in EVERY game you play."
    },
    {
      question: 'Can I join multiple teams?',
      answer: 'Yes! You can create and manage multiple teams, each with their own progress and results.'
    },
    {
      question: 'How do I use my QR code?',
      answer: 'Show your QR code (found in your profile) at each game station. The game master will scan it to record your results.'
    },
    {
      question: 'What if I lose access to my QR code?',
      answer: 'You can always access your QR code from your profile dropdown in the navigation bar. You can also download or print it for easy access.'
    },
    {
      question: 'How is my team score calculated?',
      answer: 'Your team score is the sum of all points earned across all games. Each game has a maximum point value, and you must score at least 50% to pass that game.'
    }
  ];

  return (
    <div className="about-page">
      <Navigation />
      
      <div className="container">
        <PageHeader
          title="About Microbots"
          subtitle="Learn more about our event"
          icon="ℹ️"
        />

        {/* Event Description */}
        <section className="about-section minecraft-section">
          <div className="content-card">
            <h2 className="section-title pixel-text">What is Microbots 2025?</h2>
            <p>
              Microbots is an exciting team-based gaming event where participants 
              compete across multiple challenges to earn points and prove their skills. 
              Form your team, tackle every game, and strive for victory!
            </p>
            <p>
              This Minecraft-themed competition brings together players of all skill levels
              to test their abilities across various game stations. Whether you're a competitive
              player or just looking for fun, Microbots offers an engaging experience for everyone.
            </p>
          </div>
        </section>

        {/* Event Details */}
        <section className="details-section minecraft-section">
          <h2 className="section-title pixel-text">Event Details</h2>
          <div className="details-grid responsive-grid grid-4">
            <div className="detail-card">
              <div className="card-icon">📅</div>
              <h3>Event Date</h3>
              <p>November 8-10, 2025</p>
            </div>
            
            <div className="detail-card">
              <div className="card-icon">📍</div>
              <h3>Location</h3>
              <p>Main Event Hall</p>
            </div>
            
            <div className="detail-card">
              <div className="card-icon">👥</div>
              <h3>Team Size</h3>
              <p>1-5 Members per Team</p>
            </div>
            
            <div className="detail-card">
              <div className="card-icon">🎮</div>
              <h3>Total Games</h3>
              <p>{games?.length || 0} Exciting Challenges</p>
            </div>
          </div>
        </section>

        {/* Rules Recap */}
        <section className="rules-section minecraft-section">
          <h2 className="section-title pixel-text">Event Rules</h2>
          
          <div className="rules-list">
            <div className="rule-item">
              <span className="rule-number">1</span>
              <div className="rule-content">
                <h4>Complete All Games</h4>
                <p>Each team must complete ALL available games to qualify for completion</p>
              </div>
            </div>
            
            <div className="rule-item">
              <span className="rule-number">2</span>
              <div className="rule-content">
                <h4>Score Requirements</h4>
                <p>Score at least 50% of maximum points in each game to pass</p>
              </div>
            </div>
            
            <div className="rule-item">
              <span className="rule-number">3</span>
              <div className="rule-content">
                <h4>QR Code Usage</h4>
                <p>Use your QR code to record results at each game station</p>
              </div>
            </div>
            
            <div className="rule-item">
              <span className="rule-number">4</span>
              <div className="rule-content">
                <h4>Track Progress</h4>
                <p>Check your team's progress anytime through the app</p>
              </div>
            </div>
            
            <div className="rule-item">
              <span className="rule-number">5</span>
              <div className="rule-content">
                <h4>Fair Play</h4>
                <p>Fair play and sportsmanship are mandatory for all participants</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq-section minecraft-section">
          <h2 className="section-title pixel-text">Frequently Asked Questions</h2>
          
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className={`faq-item ${openFaqIndex === index ? 'open' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="icon">❓</span>
                  <span className="question-text">{faq.question}</span>
                  <span className="arrow">{openFaqIndex === index ? '▲' : '▼'}</span>
                </button>
                
                {openFaqIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact/Support */}
        <section className="contact-section minecraft-section">
          <div className="contact-card">
            <h2 className="pixel-text">Need Help?</h2>
            <p>Contact our event coordinators for assistance</p>
            
            <div className="contact-methods">
              <a href="mailto:support@microbots.com" className="contact-link">
                <span className="icon">📧</span>
                <span>support@microbots.com</span>
              </a>
              
              <a href="tel:+1234567890" className="contact-link">
                <span className="icon">📞</span>
                <span>+1 (234) 567-890</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
