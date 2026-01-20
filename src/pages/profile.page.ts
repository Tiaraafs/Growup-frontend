export function renderProfile() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  // Ambil user dari localStorage
  const storedUser = localStorage.getItem("user");
  if (!storedUser) {
    window.location.href = "/"; // redirect ke login
    return;
  }

  const user = JSON.parse(storedUser);

  app.innerHTML = `
    <style>
      body, html {
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background: #f0f2f5;
      }

      #profile-container {
        max-width: 500px;
        margin: 50px auto;
        padding: 30px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.15);
      }

      h1 {
        text-align: center;
        margin-bottom: 25px;
        color: #2575fc;
      }

      .input-group {
        margin-bottom: 20px;
        position: relative;
      }

      .input-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: bold;
      }

      .input-group input {
        width: 100%;
        padding: 12px 15px;
        border-radius: 8px;
        border: 1px solid #ccc;
        font-size: 16px;
        box-sizing: border-box;
        transition: border 0.3s;
      }

      .input-group input:focus {
        border: 2px solid #2575fc;
        outline: none;
      }

      .btn-save {
        width: 100%;
        padding: 12px;
        background-color: #2575fc;
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
        transition: background 0.3s, transform 0.2s;
      }

      .btn-save:hover {
        background-color: #6a11cb;
        transform: scale(1.03);
      }

      #error {
        color: #ff4c4c;
        text-align: center;
        margin-top: 10px;
      }

      #success {
        color: #00c851;
        text-align: center;
        margin-top: 10px;
      }
    </style>

    <div id="profile-container">
      <h1>Profile Settings</h1>

      <div class="input-group">
        <label for="username">Username</label>
        <input id="username" type="text" value="${user.username}" />
      </div>

      <div class="input-group">
        <label for="email">Email (tidak bisa diubah)</label>
        <input id="email" type="email" value="${user.email}" disabled />
      </div>

      <div class="input-group">
        <label for="password">Password Baru</label>
        <input id="password" type="password" placeholder="Kosongkan jika tidak ingin ganti" />
      </div>

      <button class="btn-save" id="saveBtn">Simpan</button>
      <p id="error"></p>
      <p id="success"></p>
    </div>
  `;

  const errorEl = document.getElementById("error")!;
  const successEl = document.getElementById("success")!;

  document.getElementById("saveBtn")?.addEventListener("click", () => {
    errorEl.innerText = "";
    successEl.innerText = "";

    const username = (document.getElementById("username") as HTMLInputElement).value.trim();
    const password = (document.getElementById("password") as HTMLInputElement).value.trim();

    if (!username) {
      errorEl.innerText = "Username tidak boleh kosong!";
      return;
    }

    // Update user data
    user.username = username;
    if (password) user.password = password; // update password jika diisi

    localStorage.setItem("user", JSON.stringify(user));

    successEl.innerText = "Profile berhasil diperbarui!";
    (document.getElementById("password") as HTMLInputElement).value = "";
  });
}
