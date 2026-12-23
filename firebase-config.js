/* Paste the Firebase Web App config from Firebase Console here.
   This is the public web config; never put service-account keys or private secrets here. */
window.PIPE_PETALS_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
if (window.PIPE_PETALS_FIREBASE_CONFIG.apiKey) {
  firebase.initializeApp(window.PIPE_PETALS_FIREBASE_CONFIG);
}