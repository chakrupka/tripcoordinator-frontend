import * as Auth from '../services/auth';
import * as Api from '../services/api';

const createUserSlice = (set, get) => ({
  user: undefined,
  newUser: async (email, password, firstName, lastName) => {
    try {
      const idToken = await Auth.createUser(email, password);
      const databaseUser = await Api.createUser(idToken, {
        email,
        firstName,
        lastName,
      });
      console.log(databaseUser);
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
        },
        false,
        'user/newUser',
      );
      return databaseUser;
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
  signIn: async (email, password) => {
    try {
      const idToken = await Auth.signInUser(email, password);
      const databaseUser = await Api.fetchUser(idToken);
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
      await Auth.signOutUser();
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
  setUser: async (user) => {
    try {
      const idToken = await user.getIdToken();
      const databaseUser = await Api.fetchUser(idToken);
      console.log(databaseUser);
      set(
        ({ userSlice }) => {
          userSlice.user = databaseUser;
        },
        false,
        'user/setUser',
      );
    } catch (err) {
      get().errorSlice.newError(err);
      throw err;
    }
  },
});

export default createUserSlice;
