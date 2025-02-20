import React from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';

const LandingPage = () => {
  const { user } = useStore(({ userSlice }) => userSlice);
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
      <div className="home-screen">
        <img
          src="https://tripcoordinator.s3.us-east-1.amazonaws.com/landingpage-background.png"
          alt="background"
        />
        <div className="tagline-wrapper">
          <div className="tagline">From Scattered to There.</div>
          <div className="tagline">Seamless Trip Planning</div>
          <div className="tagline">for Friends.</div>
        </div>
        <div className="button-wrapper">
          <button
            type="button"
            className="create-button"
            onClick={handleStartJourney}
          >
            Create a Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
