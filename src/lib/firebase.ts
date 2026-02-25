import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDNaGc-NrLQC14oZeSanspxSHwxsQvuW7E",
  authDomain: "capitalgrid-fcb08.firebaseapp.com",
  projectId: "capitalgrid-fcb08",
  storageBucket: "capitalgrid-fcb08.firebasestorage.app",
  messagingSenderId: "440128277103",
  appId: "1:440128277103:web:9d49dd9a6f4ab628f45b9a"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

// Request permission and get the FCM token for specific device notifications
export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const token = await getToken(messaging, { 
        vapidKey: "YOUR_PUBLIC_VAPID_KEY_FROM_FIREBASE_CONSOLE" 
      });
      return token;
    }
  } catch (error) {
    console.error("Notification permission error:", error);
  }
  return null;
};