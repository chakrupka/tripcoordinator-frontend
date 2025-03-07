import React, { useState } from 'react';
import HotelsApi from '../../services/hotels';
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
      const fetchHotelsResponse = await HotelsApi.fetchHotels(
        hotelQuery,
        current.location,
      );
      if (hotelQuery.length === 0) {
        setError('Please enter a query.');
        setHotelResults([]);
      } else if (fetchHotelsResponse.length === 0) {
        setError('No hotels found. Please try a different query.');
        setHotelResults([]);
      } else {
        setHotelResults(fetchHotelsResponse);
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

  const renderHotelResult = (hotel) => {
    const splitIndex = hotel.display_name.indexOf(', ');
    return (
      <button
        key={hotel.place_id}
        type="button"
        className={`hotel-result-item ${
          selectedHotel?.place_id === hotel.place_id ? 'enabled' : ''
        }`}
        onClick={() => handleSelectHotel(hotel)}
      >
        <p>{hotel.display_name.slice(0, splitIndex)}</p>
        <p>{hotel.display_name.slice(splitIndex + 1)}</p>
      </button>
    );
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" id="hotels">
        <h2 className="modal-title">
          Add Hotel for {member.profile.firstName}
        </h2>
        <hr />
        <div className="modal-lookup">
          <input
            type="text"
            placeholder="Enter Hotel Name"
            value={hotelQuery}
            onChange={(e) => setHotelQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                searchHotels();
              }
            }}
          />
          <button type="button" onClick={searchHotels} disabled={loading}>
            {loading ? 'Searching...' : 'Search Hotels'}
          </button>
          {error && <p className="modal-error">{error}</p>}
          {hotelResults.length > 0 && (
            <div className="hotel-results">
              {hotelResults.map((hotel) => renderHotelResult(hotel))}
            </div>
          )}
        </div>
        <div className="view-controls">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={selectedHotel ? 'enabled' : 'disabled'}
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
