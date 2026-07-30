// firebase-messaging-sw.js
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyBRwdpJ-B8k-uiCaEpmMBCQwbIQMceiAC8",
  authDomain: "bap-rio-piura.firebaseapp.com",
  databaseURL: "https://bap-rio-piura-default-rtdb.firebaseio.com",
  projectId: "bap-rio-piura",
  storageBucket: "bap-rio-piura.firebasestorage.app",
  messagingSenderId: "831664079",
  appId: "1:831664079:web:1371b399721afecf226cba"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Manejar notificaciones cuando la app está en segundo plano
messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/mgp.png',
    badge: '/mgp.png'
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});