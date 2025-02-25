import * as Auth from '../services/auth';
import * as tcApi from '../services/tripcoordinator-api';

const createTripSlice = (set, get) => ({
  current: null,
  trips: [],
  createTrip: async (tripFields) => {
    try {
      const user = Auth.getUser();
      const idToken = await user.getIdToken();
      const createdTrip = await tcApi.createTrip(idToken, tripFields);
      set(
        ({ tripSlice }) => {
          tripSlice.current = createdTrip;
          tripSlice.trips.push(createdTrip);
        },
        false,
        'trip/newTrip',
      );
      get().userSlice.setAndFetchUser(user);
      return createdTrip;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  getTrips: async () => {
    try {
      const idToken = await Auth.getUser().getIdToken();
      const { user } = get().userSlice;
      const trips = await Promise.all(
        user.trips.map((tripId) => {
          return tcApi.fetchTrip(idToken, tripId);
        }),
      );
      set(
        ({ tripSlice }) => {
          tripSlice.trips = trips;
        },
        false,
        'trip/getTrips',
      );
      return trips;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  getTrip: async (tripId, passedIdToken = null) => {
    try {
      const idToken = passedIdToken || (await Auth.getUser().getIdToken());
      const trip = await tcApi.fetchTrip(idToken, tripId);
      set(
        ({ tripSlice }) => {
          tripSlice.current = trip;
        },
        false,
        'trip/getTrip',
      );
      return trip;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  setTrip: async (trip) => {
    set(
      ({ tripSlice }) => {
        tripSlice.current = trip;
      },
      false,
      'trip/setTrip',
    );
  },
});

export default createTripSlice;
