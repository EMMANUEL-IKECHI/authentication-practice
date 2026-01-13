const API = "http://localhost:5000/api/auth";

async function signup() {
    console.log("Signing up");
    document.getElementById("signup").textContent = "Signing Up...";
    setTimeout(() => { document.getElementById("signup").textContent = "Sign Up"; }, 1500)
    await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({
            email: document.getElementById("s-email").value,
            password: document.getElementById("s-password").value
        })
    })
}

async function login() {
    console.log("Logging in");
    document.getElementById("login").textContent = "Logging In...";
    setTimeout(() => { document.getElementById("login").textContent = "Logged In"; }, 1500)

    const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email: document.getElementById("l-email").value,
            password: document.getElementById("l-password").value
        })
    });

    const data = await res.json();
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
}