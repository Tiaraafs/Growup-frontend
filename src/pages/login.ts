export function renderLogin() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = `
    <h1>Login</h1>

    <input id="username" placeholder="Username" />
    <input id="password" type="password" placeholder="Password" />
    <button id="loginBtn">Login</button>

    <p id="error" style="color:red; text-align:center;"></p>
  `;

  document.getElementById("loginBtn")?.addEventListener("click", () => {
    const username = (document.getElementById("username") as HTMLInputElement).value;
    const password = (document.getElementById("password") as HTMLInputElement).value;

    if (username === "admin" && password === "admin") {
      localStorage.setItem("isLogin", "true");
      window.location.reload();
    } else {
      const error = document.getElementById("error");
      if (error) error.textContent = "Username atau password salah";
    }
  });
}
