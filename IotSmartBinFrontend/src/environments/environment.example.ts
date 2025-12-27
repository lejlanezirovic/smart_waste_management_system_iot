import { initializeApp } from "firebase/app";
export const firebaseConfig = {
    apiKey: "you_api_key",
    authDomain: "your_auth_domain",
    databaseURL: "your_firebase_database_url",
    projectId: "your_project_id",
    storageBucket: "your_storageBucket",
    messagingSenderId: "your_message_sender_id",
    appId: "your_app_id"
  };

const app = initializeApp(firebaseConfig);