export function renderDashboard() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = `
    <h1>Dashboard</h1>
    <p>Selamat datang di GrowUp</p>

    <button id="toRole">Kelola Role</button>
    <button id="logout">Logout</button>
  `;

  document.getElementById("toRole")?.addEventListener("click", async () => {
    const module = await import("./role");
    module.renderRoles();
  });

  document.getElementById("logout")?.addEventListener("click", () => {
    localStorage.removeItem("isLogin");
    window.location.reload();
  });
}
