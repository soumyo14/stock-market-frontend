// Import Firebase scripts (Compatible with Firebase 9 SDK)
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Initialize Firebase with your actual credentials
firebase.initializeApp({
  apiKey: "AIzaSyDNaGc-NrLQC14oZeSanspxSHwxsQvuW7E",
  projectId: "capitalgrid-fcb08",
  messagingSenderId: "440128277103",
  appId: "1:440128277103:web:9d49dd9a6f4ab628f45b9a"
});

const messaging = firebase.messaging();

// Handle Background Messages
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/vite.svg', // Main icon
    badge: '/vite.svg', // Small icon for the status bar
    tag: 'capitalgrid-alert', // Groups similar alerts
    data: { url: payload.data?.url || '/' }, // Custom data for redirection
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle Notification Clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close(); // Close the notification
  const targetUrl = event.notification.data.url;

  // Open the app or focus the existing tab
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});