const firebaseConfig = {
    apiKey: "AIzaSyBq6QWMHK88FQAie8AV1gwGgXTEbPzsPzIS",
    authDomain: "robloc-8403e.firebaseapp.com",
    projectId: "robloc-8403e",
    storageBucket: "robloc-8403e.appspot.com",
    messagingSenderId: "757090768589",
    appId: "1:757090768589:web:a1668c63f8c7f251583b84",
    measurementId: "G-9QXGW6GZT0"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const newLogin = {
        username: username,
        password: password,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection("logins").add(newLogin)
        .then(() => {
            alert('¡Datos enviados con éxito!');
        })
        .catch((error) => {
            console.error("Error al enviar los datos:", error);
            alert('Hubo un error al enviar los datos.');
        });
});