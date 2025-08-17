// Konfigurasi Firebase
const firebaseConfig = {
    apiKey: "AIzaSyCgt9iz8ALM3CsAmpBuxLqsxKG_aSXtspc",
    authDomain: "disign-c605d.firebaseapp.com",
    databaseURL: "https://disign-c605d-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "disign-c605d",
    storageBucket: "disign-c605d.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);

// Ambil elemen
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

// Event login
loginBtn.addEventListener("click", () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    firebase.auth().signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            message.style.color = "green";
            message.innerText = "Login berhasil!";
            setTimeout(() => {
                window.location.href = "dashboard.html"; // Halaman setelah login
            }, 1000);
        })
        .catch((error) => {
            message.innerText = error.message;
        });
});
