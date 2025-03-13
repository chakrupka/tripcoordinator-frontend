import React, { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faArrowUpFromBracket,
  faUpload,
} from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router';
import DatePicker from 'react-datepicker';
import useStore from '../store';
import uploadImage from '../services/s3';
import 'react-datepicker/dist/react-datepicker.css';

const CreateTrip = () => {
  const { current, createTrip } = useStore((store) => store.tripSlice);
  const navigate = useNavigate();
  const [img, setImg] = useState(null);
  const [viewNext, setViewNext] = useState(false);
  const [tripUrl, setTripUrl] = useState('');
  const [tripDetails, setTripDetails] = useState({
    tripName: '',
    location: '',
    startDate: new Date(),
    endDate: new Date(),
    coverUrl: '',
  });
  const [error, setError] = useState(null);
  const errorTimeoutRef = useRef(null);

  const flashError = (errorMessage) => {
    setError(errorMessage);
    if (errorTimeoutRef.current) {
      clearTimeout(errorTimeoutRef.current);
    }
    errorTimeoutRef.current = setTimeout(() => {
      setError(null);
    }, 2000);
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    if (tripDetails.startDate > tripDetails.endDate) {
      flashError('The trip must be at least one day long!');
      return;
    }
    try {
      const coverImgUrl = img
        ? await uploadImage(img.file)
        : 'https://tripcoordinator.s3.amazonaws.com/marco-tjokro-n1QrBjI5lVA-unsplash.jpg';
      const trip = await createTrip({
        ...tripDetails,
        coverUrl: coverImgUrl,
      });
      setTripUrl(
        `${window.location.origin}/trips/${trip._id}/overview?sharing=true`,
      );
      setViewNext(true);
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
    <div className="create-trip-wrapper">
      <div className="create-trip-screen">
        <div className={viewNext ? 'container inactive' : 'container'}>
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
              placeholder="Enter a destination (e.g. London, England)"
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
          {error && <p className="create-trip-error">{error}</p>}
        </div>
        <div
          className={
            viewNext ? 'created-container active' : 'created-container'
          }
        >
          {current && (
            <>
              <div className="cover-wrapper">
                <img src={current.coverUrl} alt="trip cover" />
              </div>
              <div className="content-wrapper">
                <div className="congratulations">
                  Your trip to {current.location.split(', ')[0]} is on its way!
                </div>
                <div className="invite-link">
                  Share this trip:
                  <input value={tripUrl} readOnly />
                  <FontAwesomeIcon
                    icon={faArrowUpFromBracket}
                    onClick={() => navigator.share({ url: tripUrl })}
                  />
                </div>
                <Link
                  className="start-planning"
                  to={`/trips/${current._id}/overview`}
                >
                  Start planning
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateTrip;
