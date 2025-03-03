import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { useParams } from 'react-router';
import 'react-calendar/dist/Calendar.css';
import useStore from '../../store';

const Dates = () => {
  const [selectedDates, setSelectedDates] = useState([]);
  const { updateDates } = useStore((store) => store.tripSlice);
  const { user } = useStore((store) => store.userSlice);
  const { current, getTrip, setTrip } = useStore((store) => store.tripSlice);
  const params = useParams();

  useEffect(() => {
    if (user) {
      getTrip(params.tripId);
    }
    if (current && user) {
      const selectedMember = current.members.find((member) => member.profile._id === user._id);
      const formattedDates = selectedMember.availability.map((dateStr) => {
        const date = new Date(dateStr); // Convert string to Date object
        return date.toDateString(); // Format as "Wed Mar 19 2025"
      });
      console.log(formattedDates);
      setSelectedDates(formattedDates);
    }

    console.log(current);
    console.log(user);
    return setTrip(null);
  }, [params.tripId, user]);

  const handleUpdateDates = async (e) => {
    // need to do better error handling / form verification here

    e.preventDefault();
    try {
      console.log(selectedDates);
      console.log(...selectedDates);
      await updateDates(params.tripId, { selectedDates });
    } catch (err) {
      console.log(err);
    }
  };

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
      <button onClick={handleUpdateDates} className="dates-submit" type="submit">Submit Dates</button>

      <p>Selected Dates: {selectedDates.join(', ')}</p>
    </div>
  ) : (<div>Loading</div>);
};

export default Dates;
