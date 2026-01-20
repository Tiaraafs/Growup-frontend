// src/pages/login.page.ts
import { usersList } from "../data/users.data";
import type { User } from "../models/user.model";

export function renderLogin() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = `
    <style>
      body, html { margin:0; padding:0; height:100%; font-family:Arial,sans-serif; }
      #app { height:100%; display:flex; justify-content:center; align-items:center; background:linear-gradient(120deg,#6a11cb,#2575fc); background-size:400% 400%; animation:gradientBG 15s ease infinite; }
      @keyframes gradientBG { 0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%} }
      #login-container { width:90%; max-width:400px; padding:40px 30px; border-radius:15px; background:rgba(255,255,255,0.95); box-shadow:0 10px 30px rgba(0,0,0,0.25); text-align:center; }
      h1 { margin-bottom:25px; font-size:28px; }
      .input-group { position:relative; margin:15px 0; width:100%; }
      .input-group input { width:100%; padding:12px 35px; border-radius:8px; border:1px solid #ccc; font-size:16px; box-sizing:border-box; transition:border 0.3s; }
      .input-group input:focus { border:2px solid #2575fc; outline:none; }
      .input-group .icon { position:absolute; top:50%; left:10px; transform:translateY(-50%); font-size:18px; color:#555; pointer-events:none; }
      .input-group .toggle-password { position:absolute; top:50%; right:10px; transform:translateY(-50%); cursor:pointer; font-size:16px; color:#555; }
      #login { width:100%; padding:12px; background:#2575fc; color:white; font-weight:bold; border:none; border-radius:8px; margin-top:20px; cursor:pointer; transition:background 0.3s, transform 0.2s; }
      #login:hover { background:#6a11cb; transform:scale(1.03); }
      #error { color:#ff4c4c; margin-top:10px; text-align:center; }
      #success { color:#00c851; margin-top:10px; text-align:center; }
      @media(max-width:500px){#login-container{padding:30px 20px}h1{font-size:24px}}
    </style>

    <div id="login-container">
      <h1>Login GrowUp</h1>
      <div class="input-group"><span class="icon">📧</span><input id="email" type="email" placeholder="Email"/></div>
      <div class="input-group"><span class="icon">🔒</span><input id="password" type="password" placeholder="Password"/><span class="toggle-password" id="togglePassword">👁️</span></div>
      <button id="login">Login</button>
      <p id="error"></p>
      <p id="success"></p>
    </div>
  `;

  const emailInput = document.getElementById("email") as HTMLInputElement;
  const passwordInput = document.getElementById("password") as HTMLInputElement;
  const togglePassword = document.getElementById("togglePassword")!;
  const errorEl = document.getElementById("error")!;
  const successEl = document.getElementById("success")!;

  // Toggle password
  togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePassword.textContent = "🙈";
    } else {
      passwordInput.type = "password";
      togglePassword.textContent = "👁️";
    }
  });

  // Login function
  const loginHandler = () => {
    errorEl.innerText = "";
    successEl.innerText = "";
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      errorEl.innerText = "Email dan password wajib diisi!";
      return;
    }

    const user: User | undefined = usersList.find(u => u.email === email && u.password === password);

    if (!user) {
      errorEl.innerText = "Email atau password salah!";
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    successEl.innerText = `Login berhasil! Selamat datang, ${user.username}`;

    setTimeout(() => window.location.reload(), 1000);
  };

  document.getElementById("login")?.addEventListener("click", loginHandler);
  passwordInput.addEventListener("keypress", e => { if (e.key === "Enter") loginHandler(); });
}
