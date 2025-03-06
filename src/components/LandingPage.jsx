import React from 'react';
import { useNavigate } from 'react-router';
import useStore from '../store';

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
      <div className="home-screen">
        <div className="background-img-wrapper">
          <img
            src="https://tripcoordinator.s3.us-east-1.amazonaws.com/landingpage-background.png"
            alt="background"
          />
        </div>
        <div className="tagline-wrapper">
          <h1>
            From Scattered to There.
            <br />
            Seamless Trip Planning
            <br />
            for Friends.
          </h1>
        </div>
        <div className="button-wrapper">
          <button type="button" onClick={handleStartJourney}>
            Create a Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
