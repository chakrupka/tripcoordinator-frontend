import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faUpload } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router';
import DatePicker from 'react-datepicker';
import useStore from '../store';
import uploadImage from '../services/s3';
import 'react-datepicker/dist/react-datepicker.css';

const CreateTrip = () => {
  const { createTrip } = useStore((store) => store.tripSlice);
  const navigate = useNavigate();
  const [img, setImg] = useState(null);
  const [tripDetails, setTripDetails] = useState({
    tripName: '',
    location: '',
    startDate: new Date(),
    endDate: new Date(),
    coverUrl: '',
  });

  const handleCreateTrip = async (e) => {
    // need to do better error handling / form verification here

    e.preventDefault();
    try {
      const coverImgUrl = await uploadImage(img.file);
      const trip = await createTrip({ ...tripDetails, coverUrl: coverImgUrl });
      navigate(`/trips/${trip._id}/overview`);
    } catch (err) {
      console.log(err);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImg({
        preview: window.URL.createObjectURL(file),
        file,
      });
    }
  };

  return (
    <div className="create-trip-screen">
      <div className="container">
        <div className="back-button-wrapper">
          <FontAwesomeIcon
            icon={faArrowLeft}
            onClick={() => navigate('/trips')}
          />
        </div>
        <h2 className="title">Propose a Trip</h2>
        <div className="cover-img-upload">
          <label htmlFor="image-upload">
            {img ? (
              <img id="preview" alt="preview" src={img.preview} />
            ) : (
              <>
                <div>
                  <FontAwesomeIcon icon={faUpload} />
                  Upload cover image
                </div>
              </>
            )}
            <input
              type="file"
              id="image-upload"
              name="image"
              onChange={handleImageSelect}
            />
          </label>
        </div>
        <form onSubmit={handleCreateTrip}>
          <input
            type="text"
            name="Trip name"
            placeholder="Name this trip"
            value={tripDetails.tripName}
            onChange={(e) =>
              setTripDetails({ ...tripDetails, tripName: e.target.value })
            }
            required
          />
          <input
            type="text"
            name="Destination"
            placeholder="Enter a destination"
            value={tripDetails.location}
            onChange={(e) =>
              setTripDetails({ ...tripDetails, location: e.target.value })
            }
            required
          />
          <DatePicker
            selected={tripDetails.startDate}
            popperPlacement="top"
            onChange={(date) =>
              setTripDetails({ ...tripDetails, startDate: date })
            }
          />
          <DatePicker
            selected={tripDetails.endDate}
            popperPlacement="top"
            onChange={(date) =>
              setTripDetails({ ...tripDetails, endDate: date })
            }
          />
          <button className="submit" type="submit">
            Create Trip
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTrip;
