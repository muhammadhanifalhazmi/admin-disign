// js/firebase.js
// Import SDK dari Firebase CDN
// Pastikan semua file HTML yang butuh Firebase menambahkan script ini

// Konfigurasi Firebase (punyamu sendiri)
const firebaseConfig = {
  apiKey: "AIzaSyCgt9iz8ALM3CsAmpBuxLqsxKG_aSXtspc",
  authDomain: "disign-c605d.firebaseapp.com",
  databaseURL: "https://disign-c605d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "disign-c605d",
  storageBucket: "disign-c605d.appspot.com",
  messagingSenderId: "xxxxxxx",
  appId: "1:xxxxxxx:web:xxxxxxx"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
