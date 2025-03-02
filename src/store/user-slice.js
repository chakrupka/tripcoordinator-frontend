import AuthApi from '../services/auth';
import UserApi from '../services/users';

const createUserSlice = (set, get) => ({
  user: undefined,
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
  signIn: async (email, password) => {
    try {
      const idToken = await AuthApi.signInUser(email, password);
      const databaseUser = await UserApi.fetchOwnUser(idToken);
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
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
  signOut: async () => {
    try {
      await AuthApi.signOutUser();
      set(
        ({ userSlice }) => {
          userSlice.user = null;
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
      if (user) {
        const idToken = await user.getIdToken();
        const databaseUser = await UserApi.fetchOwnUser(idToken);
        set(
          ({ userSlice }) => {
            userSlice.user = databaseUser;
          },
          false,
          'user/setAndFetchUser',
        );
      } else {
        set(
          ({ userSlice }) => {
            userSlice.user = null;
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
