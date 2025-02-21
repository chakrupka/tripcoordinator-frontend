import firebaseAuth from '../services/auth';

const createUserSlice = (set, get) => ({
  user: undefined,
  newUser: async (email, password) => {
    try {
      const createdUser = await firebaseAuth.createUser(email, password);
      set(
        ({ userSlice }) => {
          userSlice.user = createdUser.user;
        },
        false,
        'user/newUser',
      );
    } catch (err) {
      get().errorSlice.newError(err);
    }
  },
  setDisplayName: async (displayName) => {
    try {
      await firebaseAuth.updateDisplayName(displayName);
      const user = firebaseAuth.getUser();
      set(
        ({ userSlice }) => {
          userSlice.user = user;
        },
        false,
        'user/setDisplayName',
      );
    } catch (err) {
      get().errorSlice.newError(err);
    }
  },
  signIn: async (email, password) => {
    try {
      const signedInUser = await firebaseAuth.signInUser(email, password);
      set(
        ({ userSlice }) => {
          userSlice.user = signedInUser.user;
        },
        false,
        'user/signInUser',
      );
    } catch (err) {
      get().errorSlice.newError(err);
    }
  },
  signOut: async () => {
    try {
      await firebaseAuth.signOutUser();
      set(
        ({ userSlice }) => {
          userSlice.user = null;
        },
        false,
        'user/signOutUser',
      );
    } catch (err) {
      get().errorSlice.newError(err);
    }
  },
  setUser: (user) => {
    set(
      ({ userSlice }) => {
        userSlice.user = user;
      },
      false,
      'user/setUser',
    );
  },
});

export default createUserSlice;
