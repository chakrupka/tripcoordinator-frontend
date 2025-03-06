import React, { useState } from 'react';
import axios from 'axios';
import useStore from '../../store';

const AddHotelModal = ({ member, onClose }) => {
  const { current, updateHotel } = useStore((store) => store.tripSlice);
  const [hotelQuery, setHotelQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hotelResults, setHotelResults] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const searchHotels = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          `${hotelQuery} ${current.location}`,
        )}`,
      );

      if (response.data.length === 0) {
        setError('No hotels found. Please try a different query.');
        setHotelResults([]);
      } else if (hotelQuery.length === 0) {
        setError('Please enter a query.');
        setHotelResults([]);
      } else {
        setHotelResults(response.data);
      }
    } catch (err) {
      setError('Error fetching hotel details. Please try again later.');
    }
    setLoading(false);
  };

  const parseHotelName = (displayName) => {
    const parts = displayName.split(',');
    return parts.slice(0, 3).join(',').trim();
  };

  const handleSelectHotel = (hotel) => {
    setSelectedHotel(hotel);
  };

  const handleAddHotel = async () => {
    if (!selectedHotel) return;

    await updateHotel(current._id, {
      hotelName: parseHotelName(selectedHotel.display_name),
      hotelLatitude: selectedHotel.lat,
      hotelLongitude: selectedHotel.lon,
    });

    onClose();
  };

  return (
    <div className="add-hotel-modal-overlay">
      <div className="add-hotel-modal-content">
        <h2 className="modal-title">Add Hotel for {member.profile.firstName}</h2>
        <hr />
        <div className="hotel-search-container">
          <input
            type="text"
            className="hotel-modal-input"
            placeholder="Enter Hotel Name"
            value={hotelQuery}
            onChange={(e) => setHotelQuery(e.target.value)}
          />
          <button
            type="button"
            className="hotel-search-button"
            onClick={searchHotels}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search Hotels'}
          </button>
          {error && <p className="hotel-modal-error">{error}</p>}
          {hotelResults.length > 0 && (
            <div className="hotel-results-container">
              {hotelResults.map((hotel) => (
                <button
                  key={hotel.place_id}
                  type="button"
                  className={`hotel-result-item ${
                    selectedHotel?.place_id === hotel.place_id ? 'enabled' : ''
                  }`}
                  onClick={() => handleSelectHotel(hotel)}
                >
                  {hotel.display_name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hotel-modal-controls">
          <button
            type="button"
            className="hotel-modal-cancel-button"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`hotel-modal-add-button ${
              selectedHotel ? 'enabled' : 'disabled'
            }`}
            onClick={handleAddHotel}
            disabled={!selectedHotel}
          >
            Add Hotel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddHotelModal;
