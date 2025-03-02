import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Dates = () => {
  const [selectedDates, setSelectedDates] = useState([]);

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
      return selectedDates.includes(date.toDateString()) ? 'selected' : '';
    }
    return null;
  };

  return (
    <div className="trip-container">
      <Calendar onClickDay={handleDateClick} tileClassName={tileClassName} />
      <p>Selected Dates: {selectedDates.join(', ')}</p>
    </div>
  );
};

export default Dates;
