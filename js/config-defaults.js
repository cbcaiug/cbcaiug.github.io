/**
 * The CBC AI Projects — Default Configuration
 */

window.CBC_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCkileHkaS3AymxvNnNAA_c0peWaL8RLTI",
  authDomain: "cbcaiug-auth.firebaseapp.com",
  projectId: "cbcaiug-auth",
  storageBucket: "cbcaiug-auth.firebasestorage.app",
  messagingSenderId: "570813240478",
  appId: "1:570813240478:web:d6b177bca3e291f25ed78f"
};

window.CBC_DEFAULT_CONFIG = {
  appLaunch: {
    destination: "https://cbcaiug.web.app/"
  },
  androidAppUrl: "https://cbc-ai-tool.en.uptodown.com/android",
  announcement: {
    enabled: false,
    badge: "New",
    text: "",
    url: ""
  },
  projects: [],
  contacts: [],
  customLinks: [
    {
      id: "training-reg",
      label: "Teacher Training Registration",
      sublabel: "Sign up for workshops",
      url: "register.html",
      icon: "graduation-cap",
      enabled: true,
      badge: "Workshop"
    }
  ]
};
