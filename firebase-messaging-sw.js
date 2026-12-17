
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCp7ZbWSUjsX5WP37T80pYpaOSpstdQqDo",
  authDomain: "livreur-c049b.firebaseapp.com",
  projectId: "livreur-c049b",
  storageBucket: "livreur-c049b.firebasestorage.app",
  messagingSenderId: "781888937807",
  appId: "1:781888937807:web:956d783d1f2ac48fefef3a"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "متابعة التوصيل";
  const options = {
    body: payload.notification?.body || "تم تحديث حالة أحد طرودك",
    icon: "/favicon.ico",
    data: { url: payload.data?.url || "/" }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true })
      .then((windows) => {
        for (const client of windows) {
          if ("focus" in client) return client.focus();
        }
        return clients.openWindow(url);
      })
  );
});
