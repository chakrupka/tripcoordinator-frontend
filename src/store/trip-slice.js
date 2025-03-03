import AuthApi from '../services/auth';
import TripsApi from '../services/trips';

const createTripSlice = (set, get) => ({
  current: null,
  trips: [],
  createTrip: async (tripFields) => {
    try {
      const user = AuthApi.getUser();
      const idToken = await user.getIdToken();
      const createdTrip = await TripsApi.createTrip(idToken, tripFields);
      set(
        ({ tripSlice }) => {
          tripSlice.current = { ...createdTrip, flights: [] };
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
          tripSlice.current = trip ? { ...trip, flights: trip.flights || [] } : { flights: [] };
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
    const idToken = await AuthApi.getUser().getIdToken();
    const updatedTrip = await TripsApi.inviteMember(idToken, tripId, email);
    set(
      ({ tripSlice }) => {
        tripSlice.current = updatedTrip;
      },
      false,
      'trip/inviteTripMember',
    );
  },
  addMemberFlight: async (tripId, flightData) => {
    const idToken = await AuthApi.getUser().getIdToken();
    const updatedTrip = await TripsApi.addFlight(idToken, tripId, flightData);
    set(
      ({ tripSlice }) => {
        tripSlice.current = updatedTrip;
        tripSlice.current.flights = [...(tripSlice.current.flights || []), flightData];
      },
      false,
      'trip/inviteTripMember',
    );
  },
  setTrip: (trip) => {
    set(
      ({ tripSlice }) => {
        tripSlice.current = trip ? { ...trip, flights: trip.flights || [] } : { flights: [] };
      },
      false,
      'trip/setTrip',
    );
  },

  addFlightToTrip: async (flightData) => {
    try {
      set(
        ({ tripSlice }) => {
          if (!tripSlice.current) return;
          tripSlice.current.flights = [...(tripSlice.current.flights || []), flightData];
        },
        false,
        'trip/addFlightToTrip',
      );
    } catch (err) {
      console.error('Error adding flight:', err);
      throw err;
    }
  },

  setShowFlightModal: (isOpen) => {
    set(
      ({ tripSlice }) => {
        tripSlice.showFlightModal = isOpen;
      },
      false,
      'trip/setShowFlightModal',
    );
  },

  setFlightNumber: (number) => {
    set(
      ({ tripSlice }) => {
        tripSlice.flightNumber = number;
      },
      false,
      'trip/setFlightNumber',
    );
  },
});

export default createTripSlice;
