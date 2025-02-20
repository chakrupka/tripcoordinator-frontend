import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyAfdjonzjPNHeACInT0Y4ftVHJ3JLQLWrk',
  authDomain: 'tripcoordinator-ddba3.firebaseapp.com',
  projectId: 'tripcoordinator-ddba3',
  storageBucket: 'tripcoordinator-ddba3.firebasestorage.app',
  messagingSenderId: '497258050108',
  appId: '1:497258050108:web:378ceaf4b3890088fc4939',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const createUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

const updateDisplayName = (displayName) => {
  return updateProfile(auth.currentUser, { displayName });
};

const signInUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const signOutUser = () => {
  return signOut(auth);
};

const subscribeToUser = (callback) => onAuthStateChanged(auth, callback);

const getUser = () => {
  return auth.currentUser;
};

export default {
  createUser,
  updateDisplayName,
  signInUser,
  signOutUser,
  subscribeToUser,
  getUser,
};
