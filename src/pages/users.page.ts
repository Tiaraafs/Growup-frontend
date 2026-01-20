// src/pages/users.page.ts
import { usersList } from "../data/users.data";
import type { User } from "../models/user.model";

export function renderUsers() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = `
    <style>
      body, html { margin:0; padding:0; font-family:Arial,sans-serif; background:#f0f2f5; }
      #users-container { max-width:1000px; margin:30px auto; padding:20px; }
      h1 { text-align:center; color:#2575fc; margin-bottom:20px; }
      #searchInput { width:100%; padding:12px 15px; margin-bottom:20px; border-radius:8px; border:1px solid #ccc; font-size:16px; box-sizing:border-box; }
      #addUserBtn { padding:10px 20px; background:#2575fc; color:white; border:none; border-radius:8px; cursor:pointer; margin-bottom:15px; font-weight:bold; }
      #addUserBtn:hover { background:#6a11cb; }
      .cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:20px; }
      .card { background:white; border-radius:12px; padding:15px; box-shadow:0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s, box-shadow 0.3s; }
      .card:hover { transform:translateY(-5px); box-shadow:0 10px 25px rgba(0,0,0,0.2); }
      .card h3 { margin:0 0 10px 0; color:#2575fc; }
      .card p { margin:5px 0; }
      .btn-edit, .btn-delete { padding:5px 10px; border:none; border-radius:6px; cursor:pointer; color:white; margin-right:5px; margin-top:10px; }
      .btn-edit { background:#6a11cb; }
      .btn-edit:hover { background:#8e3ffc; }
      .btn-delete { background:#ff4c4c; }
      .btn-delete:hover { background:#ff1f1f; }
      #userForm { display:none; margin-bottom:20px; padding:20px; background:#f7f7f7; border-radius:10px; }
      #userForm input { width:100%; padding:10px; margin-bottom:10px; border-radius:6px; border:1px solid #ccc; }
      #userForm button { padding:10px 20px; border:none; border-radius:8px; cursor:pointer; color:white; background:#2575fc; }
      #userForm button:hover { background:#6a11cb; }
      #error, #success { text-align:center; margin:5px 0; }
      #error { color:#ff4c4c; }
      #success { color:#00c851; }
      @media(max-width:500px){#userForm{padding:15px}}
    </style>

    <div id="users-container">
      <h1>Users Management</h1>
      <input type="text" id="searchInput" placeholder="Search by username or email..." />
      <button id="addUserBtn">Tambah User</button>

      <div id="userForm">
        <input id="username" placeholder="Username" />
        <input id="email" placeholder="Email" />
        <input id="password" type="password" placeholder="Password" />
        <input id="role" placeholder="Role (Admin/Kader)" />
        <button id="saveUserBtn">Simpan</button>
        <p id="error"></p>
        <p id="success"></p>
      </div>

      <div class="cards" id="cardsContainer"></div>
    </div>
  `;

  // Elements (TypeScript-safe)
  const usernameInput = document.querySelector<HTMLInputElement>("#username")!;
  const emailInput = document.querySelector<HTMLInputElement>("#email")!;
  const passwordInput = document.querySelector<HTMLInputElement>("#password")!;
  const roleInput = document.querySelector<HTMLInputElement>("#role")!;
  const addUserBtn = document.querySelector<HTMLButtonElement>("#addUserBtn")!;
  const saveUserBtn = document.querySelector<HTMLButtonElement>("#saveUserBtn")!;
  const errorEl = document.querySelector<HTMLParagraphElement>("#error")!;
  const successEl = document.querySelector<HTMLParagraphElement>("#success")!;
  const userForm = document.querySelector<HTMLDivElement>("#userForm")!;
  const searchInput = document.querySelector<HTMLInputElement>("#searchInput")!;
  const cardsContainer = document.querySelector<HTMLDivElement>("#cardsContainer")!;

  let editingUserId: string | null = null;

  // Render user cards
  const renderCards = (filter: string = "") => {
    cardsContainer.innerHTML = "";
    const filtered = usersList.filter(u =>
      u.username.toLowerCase().includes(filter.toLowerCase()) ||
      u.email.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(u => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${u.username}</h3>
        <p><strong>Email:</strong> ${u.email}</p>
        <p><strong>Role:</strong> ${u.role?.name || ""}</p>
        <button class="btn-edit" data-id="${u.userId}">Edit</button>
        <button class="btn-delete" data-id="${u.userId}">Hapus</button>
      `;
      cardsContainer.appendChild(card);
    });

    // Edit
    cardsContainer.querySelectorAll<HTMLButtonElement>(".btn-edit").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id!;
        const user = usersList.find(u => u.userId === id)!;
        usernameInput.value = user.username;
        emailInput.value = user.email;
        passwordInput.value = "";
        roleInput.value = user.role?.name || "";
        userForm.style.display = "block";
        editingUserId = id;
        errorEl.innerText = "";
        successEl.innerText = "";
      });
    });

    // Delete
    cardsContainer.querySelectorAll<HTMLButtonElement>(".btn-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id!;
        const index = usersList.findIndex(u => u.userId === id);
        if (index !== -1) usersList.splice(index, 1);
        renderCards(searchInput.value);
      });
    });
  };

  // Show add form
  addUserBtn.addEventListener("click", () => {
    usernameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
    roleInput.value = "";
    editingUserId = null;
    userForm.style.display = "block";
    errorEl.innerText = "";
    successEl.innerText = "";
  });

  // Save user
  saveUserBtn.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const roleName = roleInput.value.trim();

    if (!username || !email || !roleName || (!editingUserId && !password)) {
      errorEl.innerText = "Semua field wajib diisi!";
      successEl.innerText = "";
      return;
    }

    if (editingUserId) {
      const user = usersList.find(u => u.userId === editingUserId)!;
      user.username = username;
      user.email = email;
      if (password) user.password = password;
      user.role = { roleId: user.role?.roleId || 2, name: roleName };
      successEl.innerText = "User berhasil diperbarui!";
    } else {
      const newUser: User = {
        userId: (usersList.length + 1).toString(),
        username,
        email,
        password,
        roleId: 2,
        role: { roleId: 2, name: roleName },
      };
      usersList.push(newUser);
      successEl.innerText = "User berhasil ditambahkan!";
    }

    errorEl.innerText = "";
    userForm.style.display = "none";
    renderCards(searchInput.value);
  });

  // Search
  searchInput.addEventListener("input", () => renderCards(searchInput.value));

  // Initial render
  renderCards();
}
