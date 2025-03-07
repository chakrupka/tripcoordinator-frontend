import AuthApi from '../services/auth';
import TripsApi from '../services/trips';

const createTripSlice = (set, get) => ({
  current: null,
  createTrip: async (tripFields) => {
    try {
      const user = AuthApi.getUser();
      const idToken = await user.getIdToken();
      const createdTrip = await TripsApi.createTrip(idToken, tripFields);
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
      const idToken = passedIdToken || (await AuthApi.getUser().getIdToken());
      const trip = await TripsApi.fetchTrip(idToken, tripId);
      set(
        ({ tripSlice }) => {
          tripSlice.current = trip;
        },
        false,
        'trip/getTrip',
      );
      get().flightSlice.fetchFlightPaths(trip.members);
      return trip;
    } catch (err) {
      get().errorSlice.newError(err);
      return null;
    }
  },
  getTripAnonymously: async (tripId) => {
    try {
      const idToken = await AuthApi.getUser().getIdToken();
      const trip = await TripsApi.fetchTripAnonymously(idToken, tripId);
      set(
        ({ tripSlice }) => {
          tripSlice.current = trip;
        },
        false,
        'trip/getTripAnonymously',
      );
      get().flightSlice.fetchFlightPaths(trip.members);
      return trip;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  updateDates: async (tripId, tripDates) => {
    try {
      const idToken = await AuthApi.getUser().getIdToken();
      const updatedTrip = await TripsApi.updateDates(
        idToken,
        tripId,
        tripDates,
      );
      set(
        ({ tripSlice }) => {
          tripSlice.current = updatedTrip;
        },
        false,
        'trip/updateDates',
      );
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  inviteMemberByEmail: async (tripId, email) => {
    try {
      const idToken = await AuthApi.getUser().getIdToken();
      const updatedTrip = await TripsApi.inviteMember(idToken, tripId, email);
      set(
        ({ tripSlice }) => {
          tripSlice.current = updatedTrip;
        },
        false,
        'trip/inviteTripMember',
      );
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  addMemberFlights: async (tripId, flights, type) => {
    try {
      const idToken = await AuthApi.getUser().getIdToken();
      const updatedTrip = await TripsApi.addFlights(
        idToken,
        tripId,
        flights,
        type,
      );
      set(
        ({ tripSlice }) => {
          tripSlice.current = updatedTrip;
        },
        false,
        'trip/addMemberFlights',
      );
      get().flightSlice.fetchFlightPaths(updatedTrip.members);
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  updateHotel: async (tripId, hotelFields) => {
    try {
      const idToken = await AuthApi.getUser().getIdToken();
      const updatedTrip = await TripsApi.setHotel(idToken, tripId, hotelFields);
      set(
        ({ tripSlice }) => {
          tripSlice.current = updatedTrip;
        },
        false,
        'trip/updateHotel',
      );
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
