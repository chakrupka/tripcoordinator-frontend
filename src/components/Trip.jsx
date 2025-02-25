import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import useStore from '../store';

const Trip = () => {
  const { current, setTrip, getTrip } = useStore((store) => store.tripSlice);
  const params = useParams();

  useEffect(() => {
    getTrip(params.tripId);

    return setTrip(null);
  }, [params.tripId]);

  return <div>{current.id}</div>;
};

export default Trip;
