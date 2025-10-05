document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); 

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    let validUser = "admin";
    let validPass = "12345";

    if (username === "" || password === "") {
        errorMsg.textContent = "Username dan Password wajib diisi!";
    } else if (username === validUser && password === validPass) {
        window.location.href = "dashboard.html";
    } else {
        errorMsg.textContent = "Username atau Password salah!";
    }
});