import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import app from '../configs/firebase_config';
import useStore from '../store';

const auth = getAuth(app);
const { newError } = useStore(({ errorSlice }) => errorSlice);

const newUser = async (email, password) => {
  try {
    const createdUser = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return createdUser.user;
  } catch (err) {
    newError(err);
    return null;
  }
};

const setDisplayName = async (displayName) => {
  try {
    await updateProfile(auth.currentUser, {
      displayName,
    });
    return auth.currentUser;
  } catch (err) {
    newError(err);
    return null;
  }
};

const signIn = async (email, password) => {
  try {
    const signedInUser = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return signedInUser.user;
  } catch (err) {
    newError(err);
    return null;
  }
};

const signOutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (err) {
    newError(err);
    return false;
  }
};

const subscribeToUser = (callback) => {
  return onAuthStateChanged(auth, callback);
};

const getUser = () => {
  const user = auth.currentUser;
  return user || null;
};

export default {
  newUser,
  signIn,
  signOutUser,
  subscribeToUser,
  getUser,
  setDisplayName,
};
