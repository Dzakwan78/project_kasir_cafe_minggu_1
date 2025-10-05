document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // cegah form submit normal

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    // Username & Password contoh
    let validUser = "admin";
    let validPass = "12345";

    if (username === "" || password === "") {
        errorMsg.textContent = "Username dan Password wajib diisi!";
    } else if (username === validUser && password === validPass) {
        // Jika benar, masuk ke dashboard
        window.location.href = "dashboard.html";
    } else {
        errorMsg.textContent = "Username atau Password salah!";
    }
});