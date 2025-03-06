import AuthApi from '../services/auth';
import TripsApi from '../services/trips';
import UserApi from '../services/users';

const createUserSlice = (set, get) => ({
  user: undefined,
  anonymous: false,
  createUser: async (email, password, firstName, lastName) => {
    try {
      const idToken = await AuthApi.createUser(email, password);
      const databaseUser = await UserApi.createUser(idToken, {
        email,
        firstName,
        lastName,
      });
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
          userSlice.anonymous = false;
        },
        false,
        'user/createUser',
      );
      return databaseUser;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  convertAnonymousUser: async (
    email,
    password,
    firstName,
    lastName,
    tripId,
  ) => {
    try {
      const idToken = await AuthApi.linkAnonymousUser(email, password);
      await UserApi.createUser(idToken, {
        email,
        firstName,
        lastName,
      });
      await TripsApi.joinTrip(idToken, tripId);
      const updatedUser = await UserApi.fetchOwnUser(idToken);
      set(
        ({ userSlice }) => {
          userSlice.user = updatedUser;
          userSlice.anonymous = false;
        },
        false,
        'user/convertAnonymousUser',
      );
      return updatedUser;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  signIn: async (email, password) => {
    try {
      const idToken = await AuthApi.signInUser(email, password);
      const databaseUser = await UserApi.fetchOwnUser(idToken);
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
          userSlice.anonymous = false;
        },
        false,
        'user/signInUser',
      );
      return databaseUser;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  signInAndJoinTrip: async (email, password, tripId) => {
    try {
      const idToken = await AuthApi.signInUser(email, password);
      await TripsApi.joinTrip(idToken, tripId);
      const databaseUser = await UserApi.fetchOwnUser(idToken);
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
          userSlice.anonymous = false;
        },
        false,
        'user/signInAndJoinTrip',
      );
      return databaseUser;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  leaveTrip: async (tripId) => {
    try {
      const idToken = await AuthApi.getUser().getIdToken();
      await TripsApi.removeFromTrip(idToken, tripId);
      const databaseUser = await UserApi.fetchOwnUser(idToken);
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
        },
        false,
        'user/leaveTrip',
      );
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  signOut: async () => {
    try {
      await AuthApi.signOutUser();
      set(
        ({ userSlice }) => {
          userSlice.user = null;
          userSlice.anonymous = false;
        },
        false,
        'user/signOutUser',
      );
      return true;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  setAndFetchUser: async (user) => {
    try {
      if (user && !user.isAnonymous) {
        const idToken = await user.getIdToken();
        const databaseUser = await UserApi.fetchOwnUser(idToken);
        set(
          ({ userSlice }) => {
            userSlice.user = databaseUser;
            userSlice.anonymous = false;
          },
          false,
          'user/setAndFetchUser',
        );
      } else if (user && user.isAnonymous) {
        set(
          ({ userSlice }) => {
            userSlice.user = null;
            userSlice.anonymous = true;
          },
          false,
          'user/setAndFetchUser',
        );
      } else {
        set(
          ({ userSlice }) => {
            userSlice.user = null;
            userSlice.anonymous = false;
          },
          false,
          'user/setAndFetchUser',
        );
      }
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
});

export default createUserSlice;
