import React from 'react';
import { Stepper } from 'react-form-stepper';
import '../../style.scss';

const ProgressBar = ({ current }) => {
  if (!current) return null;
  const allUsersBookedArrival = current.members.every(
    (member) => member.flights?.arrival?.length > 0,
  );
  const allUsersBookedDeparture = current.members.every(
    (member) => member.flights?.departure?.length > 0,
  );
  const hotelBooked =
    typeof current.hotelName === 'string' && current.hotelName.trim() !== '';

  let step = -1;
  if (allUsersBookedArrival) step = 0;
  if (allUsersBookedArrival && allUsersBookedDeparture) step = 1;
  if (allUsersBookedArrival && allUsersBookedDeparture && hotelBooked) step = 2;
  if (step === 2) {
    step = 3;
  }

  return (
    <Stepper
      steps={[
        { label: 'All Arrival Flights Booked' },
        { label: 'All Departure Flights Booked' },
        { label: 'Hotel Booked' },
        { label: 'Have Fun on Your Trip!' },
      ]}
      activeStep={step}
      className="trip-progress"
      styleConfig={{
        activeBgColor: '#1d5d9b',
        completedBgColor: '#1d5d9b',
        inactiveBgColor: '#9f9f9f',
        activeTextColor: '#ffffff',
        completedTextColor: '#ffffff',
        inactiveTextColor: '#3c3c3c',
        connectorColor: '#c2c2c2',
        connectorActiveColor: '#0077b6',
        size: 32,
        circleFontSize: 14,
        stepIndicatorBorderRadius: '50%',
      }}
    />
  );
};

export default ProgressBar;
