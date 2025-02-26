import * as Auth from '../services/auth';
import * as tcApi from '../services/tripcoordinator-api';

const createTripSlice = (set, get) => ({
  current: null,
  createTrip: async (tripFields) => {
    try {
      const user = Auth.getUser();
      const idToken = await user.getIdToken();
      const createdTrip = await tcApi.createTrip(idToken, tripFields);
      set(
        ({ tripSlice }) => {
          tripSlice.current = createdTrip;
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
  setTrip: (trip) => {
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
