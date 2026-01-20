import { roles } from "../data/roles.data";
import type { Role } from "../models/role.model";

export function renderRoles() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = `
    <h1>Role Management</h1>

    <input id="roleName" placeholder="Nama role" />
    <button id="addRole">Tambah</button>

    <ul>
      ${roles
        .map(
          r => `
        <li>
          ${r.roleName}
          <button data-id="${r.roleId}" class="delete">Hapus</button>
        </li>
      `
        )
        .join("")}
    </ul>

    <button id="back">⬅ Kembali</button>
  `;

  // ADD ROLE
  document.getElementById("addRole")?.addEventListener("click", () => {
    const input = document.getElementById("roleName") as HTMLInputElement;
    if (!input.value) return;

    const newRole: Role = {
      roleId: Date.now(),
      roleName: input.value,
    };

    roles.push(newRole);
    renderRoles();
  });

  // DELETE ROLE
  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = Number((e.target as HTMLElement).dataset.id);
      const index = roles.findIndex(r => r.roleId === id);
      if (index !== -1) roles.splice(index, 1);
      renderRoles();
    });
  });

  // BACK
  document.getElementById("back")?.addEventListener("click", async () => {
    const module = await import("./dashboard");
    module.renderDashboard();
  });
}
