import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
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

const createUser = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );
  const idToken = await userCredential.user.getIdToken();
  return idToken;
};

const signInUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );
  const idToken = await userCredential.user.getIdToken();
  return idToken;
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
  signInUser,
  signOutUser,
  subscribeToUser,
  getUser,
};
