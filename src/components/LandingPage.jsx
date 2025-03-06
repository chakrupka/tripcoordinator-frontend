import React from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';
import landingPageHero from './img/landingPageHero.png';
import planeGraphic from './img/planeOnboarding.png';

const LandingPage = () => {
  const { user } = useStore((store) => store.userSlice);
  const navigate = useNavigate();

  const handleStartJourney = () => {
    if (user) {
      navigate('trips');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="landing-page">
      <h1 className="tag-line">From Scattered to There</h1>
      <section className="hero-section">
        <div className="background-hero-img-wrapper">
          <img src={landingPageHero} alt="background" />
          <div className="hero-content-overlay">
            <h2 className="on-image-text">Seamless Trip Planning for Friends.</h2>
            <button type="button" className="cta-button" onClick={handleStartJourney}>
              Plan a Trip
            </button>
          </div>
        </div>
      </section>
      <h1 className="watch-trip">Watch Your Trip Come Together</h1>
      <section className="invite-container">
        <div className="invite-content">
          <h2 className="section-header">Invite Your Friends</h2>
          <p className="section-body">Send and receive low commitment invites to get your trip off the ground and out of the group chat</p>
          <img src={planeGraphic} alt="section-one-image" />
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
