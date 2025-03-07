/* eslint-disable react/no-unescaped-entities */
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
      <h1 className="tag-line">From Scattered to There</h1>
      <section className="hero-section">
        <div className="background-hero-img-wrapper">
          <img
            src="https://tripcoordinator.s3.amazonaws.com/landingPageHero.png"
            alt="background"
          />
          <div className="hero-content-overlay">
            <h2 className="on-image-text">
              Seamless Trip Planning for Friends.
            </h2>
            <button
              type="button"
              className="cta-button"
              onClick={handleStartJourney}
            >
              Plan a Trip
            </button>
          </div>
        </div>
      </section>
      <h1 className="watch-trip">Watch Your Trip Come Together</h1>
      <section className="invite-container">
        <div className="invite-content-left">
          <h2 className="section-header">Invite Your Friends</h2>
          <p className="section-body">
            Send and receive low commitment invites to get your trip off the
            ground and out of the group chat
          </p>
          <img
            className="section-one-image"
            src="https://tripcoordinator.s3.amazonaws.com/planeOnboarding.png"
            alt="section-one-image"
          />
        </div>
      </section>
      <h1 className="idea-booking">
        From an Idea to a <span className="highlighted">Booking</span>
      </h1>
      <section className="invite-container">
        <div className="invite-content-right">
          <h2 className="section-header-two">
            No More Uncertainty in Availability
          </h2>
          <p className="section-body-two">
            It’s never been easier to find the dates that work for everyone in
            your group
          </p>
          <button
            type="button"
            className="second-cta-button"
            onClick={handleStartJourney}
          >
            Let's Get Planning
          </button>
          <img
            className="section-two-image"
            src="https://tripcoordinator.s3.amazonaws.com/datesOnboarding.png
"
            alt="section-two-image"
          />
        </div>
      </section>
      <section className="invite-container">
        <div className="invite-content-left">
          <h2 className="section-header-three">
            Everyone's Travel Plans All in{' '}
            <span className="highlighted">One Place</span>
          </h2>
          <p className="section-body-three">
            Waste no time sorting through messages or asking around
          </p>
          <img
            className="section-three-image"
            src="https://tripcoordinator.s3.amazonaws.com/flightsImage.png"
            alt="section-three-image"
          />
        </div>
      </section>
      <section className="invite-container">
        <div className="invite-content-right">
          <h2 className="section-header-four">Visualize Your Travel Agenda</h2>
          <p className="section-body-four">
            All of your group’s stops. In order. A vacation you can almost
            picture
          </p>
          <img
            className="section-two-image"
            src="https://tripcoordinator.s3.amazonaws.com/mapImage.png"
            alt="section-two-image"
          />
          <button
            type="button"
            className="third-cta-button"
            onClick={handleStartJourney}
          >
            Take Me There
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
