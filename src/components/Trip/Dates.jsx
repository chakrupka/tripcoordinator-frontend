import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { useParams } from 'react-router';
import 'react-calendar/dist/Calendar.css';
import useStore from '../../store';

const Dates = () => {
  const [selectedDates, setSelectedDates] = useState([]);
  const [selected, setSelected] = useState();
  const [showGroupView, setShowGroupView] = useState(true);
  const { updateDates } = useStore((store) => store.tripSlice);
  const { user } = useStore((store) => store.userSlice);
  const { current, getTrip } = useStore((store) => store.tripSlice);
  const params = useParams();

  const colorMap = new Map();

  // Adding key-value pairs
  colorMap.set(0, ['least-viable', 'No members available', 'white']);
  colorMap.set(1, ['somewhat-viable', 'Some members available', '#ffa500']);
  colorMap.set(2, ['medium-viable', 'Half of members available', '#ffdd00']);
  colorMap.set(3, ['fairly-viable', 'Most members available', '#d4ff00']);
  colorMap.set(4, ['most-viable', 'All members available', '#00ff00']);

  useEffect(() => {
    if (user && current === null) {
      getTrip(params.tripId);
    }
    if (current && user) {
      const selectedMember = current.members.find(
        (member) => member.profile._id === user._id,
      );
      const formattedDates = selectedMember.availability.map((dateStr) => {
        const date = new Date(dateStr); // Convert string to Date object
        return date.toISOString().split('T')[0]; // Format back to a date
      });
      setSelected(!!formattedDates.length);
      setSelectedDates(formattedDates);
    }
  }, [params.tripId, current, user]);

  const handleUpdateDates = async (e) => {
    e.preventDefault();
    try {
      await updateDates(params.tripId, { selectedDates });
      setShowGroupView(true);
      setSelected(selectedDates.length !== 0);
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = () => {
    setShowGroupView(false);
  };

  const handleDateClick = (date) => {
    const dateString = date.toISOString().split('T')[0];
    setSelectedDates((prevDates) =>
      prevDates.includes(dateString)
        ? prevDates.filter((d) => d !== dateString)
        : [...prevDates, dateString],
    );
  };

  const renderGroupDates = ({ date, view }) => {
    if (view === 'month') {
      let count = 0;
      let total = 0;
      current.members.forEach((member) => {
        const isDateInAvailability = member.availability.some((tempDate) =>
          tempDate.startsWith(new Date(date).toISOString().split('T')[0]),
        );
        if (isDateInAvailability) {
          count += 1;
        }
        if (member.availability) {
          total += 1;
        }
      });
      const result = Math.ceil((count / total) * 4);
      return colorMap.get(result)[0];
    }
    return null;
  };

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      return selectedDates.includes(new Date(date).toISOString().split('T')[0])
        ? 'selected'
        : 'unselected';
    }
    return null;
  };

  return current ? (
    <div className="dates-screen">
      {showGroupView ? (
        <div className="dates-container">
          <div className="dates-content">
            <div className="dates-header">
              <h1>
                Group availability for <span>{current.tripName}</span>
              </h1>
            </div>
            <Calendar tileClassName={renderGroupDates} />
            {selected ? null : (
              <div className="date-note">
                <h2>You have not entered dates yet!</h2>
                <button onClick={handleEdit} type="button">
                  Enter your dates
                </button>
              </div>
            )}
          </div>
          <div className="dates-info">
            <p>Availability:</p>
            {Array.from(colorMap)
              .reverse()
              .map(([key, value]) => (
                <div className="availabilities" key={key}>
                  <p
                    className="color-key"
                    style={{ backgroundColor: value[2] }}
                  >
                    {value[1]}
                  </p>
                </div>
              ))}
            <p>Members:</p>
            {current.members.map((member) => (
              <div className="availabilities" key={member._id}>
                <span>{member.profile.firstName}</span>
                {member.profile._id === (user && user._id) ? (
                  <button onClick={handleEdit} type="button">
                    Edit your dates
                  </button>
                ) : (
                  <p>
                    {member.availability.length}{' '}
                    {member.availability.length === 1 ? 'date' : 'dates'}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="dates-container">
          <div className="dates-content">
            <div className="dates-wrapper">
              <div className="dates-header">
                <h1 id="possible">Possible Dates</h1>
              </div>
              <Calendar
                onClickDay={handleDateClick}
                tileClassName={tileClassName}
              />
              <button
                onClick={handleUpdateDates}
                className="dates-submit"
                type="submit"
              >
                Submit Dates
              </button>
            </div>
          </div>
          <div className="dates-info">
            <h2 className="your-dates">Your Dates</h2>
            <p>Availability:</p>
            <div className="user-availabilities">
              <p id="available">You are available</p>
              <p id="not-available">You are not available</p>
            </div>
            <div className="availabilities" />
            <p>Members:</p>
            {current.members.map((member) => (
              <div className="availabilities" key={member._id}>
                <span>{member.profile.firstName}</span>
                {member.profile._id === (user && user._id) ? (
                  <span className="selecting">Selecting...</span>
                ) : (
                  <p>
                    {member.availability.length}{' '}
                    {member.availability.length === 1 ? 'date' : 'dates'}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  ) : (
    <div>Loading</div>
  );
};

export default Dates;
