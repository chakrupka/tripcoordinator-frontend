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
  colorMap.set(1, ['somewhat-viable', 'Some members available', '#af4c4c']);
  colorMap.set(2, ['medium-viable', 'Half of members available', '#af9e4c']);
  colorMap.set(3, ['fairly-viable', 'Most members available', '#91af4c']);
  colorMap.set(4, ['most-viable', 'All members available', '#4caf50']);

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
    // need to do better error handling / form verification here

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
            <p>Trip Window:</p>
            <h2>
              {new Date(current.startDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
              })}
              -
              {new Date(current.endDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
              })}
            </h2>
            <p>Availability:</p>
            {Array.from(colorMap)
              .reverse()
              .map(([key, value]) => (
                <div className="availabilities" key={key}>
                  <p
                    style={{
                      display: 'inline-block',
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: value[2],
                      marginRight: '5px',
                    }}
                  />
                  <p>{value[1]}</p>
                </div>
              ))}
            <p>Members:</p>
            {current.members.map((member) => (
              <div className="availabilities" key={member._id}>
                <span>{member.profile.firstName}</span>
                {member.profile._id === user._id ? (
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
            <div className="availabilities">
              <p
                style={{
                  display: 'inline-block',
                  width: '20px',
                  height: '20px',
                  border: '1px solid black',
                  borderRadius: '50%',
                  backgroundColor: '#4caf50',
                  marginRight: '5px',
                }}
              />
              <p>You are available</p>
            </div>
            <div className="availabilities">
              <p
                style={{
                  display: 'inline-block',
                  width: '20px',
                  height: '20px',
                  border: '1px solid black',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  marginRight: '5px',
                }}
              />
              <p>You are not available</p>
            </div>
            <p>Members:</p>
            {current.members.map((member) => (
              <div className="availabilities" key={member._id}>
                <span>{member.profile.firstName}</span>
                {member.profile._id === user._id ? (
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
