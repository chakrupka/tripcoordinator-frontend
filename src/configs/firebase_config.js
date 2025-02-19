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

export default app;
