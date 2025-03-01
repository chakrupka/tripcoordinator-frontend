import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { useParams } from 'react-router';
import 'react-calendar/dist/Calendar.css';
import useStore from '../store';

const Dates = () => {
  const [selectedDates, setSelectedDates] = useState([]);
  const { user } = useStore((store) => store.userSlice);
  const { current, getTrip, setTrip } = useStore((store) => store.tripSlice);
  const params = useParams();

  useEffect(() => {
    if (user) {
      getTrip(params.tripId);
    }
    console.log(current);
    console.log(user);
    return setTrip(null);
  }, [params.tripId, user]);

  const handleDateClick = (date) => {
    const dateString = date.toDateString(); // Normalize format for comparison

    setSelectedDates((prevDates) =>
      prevDates.includes(dateString)
        ? prevDates.filter((d) => d !== dateString) // Remove if already selected
        : [...prevDates, dateString], // Add if not selected
    );
  };

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      return selectedDates.includes(date.toDateString()) ? 'selected' : 'unselected';
    }
    return null;
  };

  return current ? (
    <div className="dates-container">
      <div className="dates-header">
        <h1><span>{current.tripName}</span> Possible Dates:</h1>
      </div>
      <Calendar onClickDay={handleDateClick} tileClassName={tileClassName} />
      <button className="dates-submit" type="submit">Submit Dates</button>

      <p>Selected Dates: {selectedDates.join(', ')}</p>
    </div>
  ) : (<div>Loading</div>);
};

export default Dates;
