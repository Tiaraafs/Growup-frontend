export function renderDashboard() {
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

      /* Navbar */
      .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: linear-gradient(135deg, #6a11cb, #2575fc);
        color: white;
        padding: 15px 30px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      }

      .navbar .logo {
        font-size: 20px;
        font-weight: bold;
      }

      .navbar .user {
        font-size: 16px;
      }

      /* Layout */
      .dashboard-layout {
        display: flex;
        min-height: calc(100vh - 60px);
      }

      /* Sidebar */
      .sidebar {
        width: 220px;
        background-color: #fff;
        box-shadow: 2px 0 10px rgba(0,0,0,0.1);
        padding-top: 20px;
        display: flex;
        flex-direction: column;
      }

      .sidebar a {
        padding: 12px 20px;
        text-decoration: none;
        color: #333;
        font-weight: 500;
        transition: background 0.3s;
      }

      .sidebar a:hover {
        background-color: #2575fc;
        color: white;
        border-radius: 8px;
      }

      /* Main content */
      .main-content {
        flex: 1;
        padding: 30px;
      }

      .welcome {
        font-size: 22px;
        margin-bottom: 20px;
        color: #2575fc;
      }

      .cards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 20px;
      }

      .card {
        background: linear-gradient(135deg, #6a11cb, #2575fc);
        color: white;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        transition: transform 0.3s, box-shadow 0.3s;
      }

      .card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      }

      .card h3 {
        margin: 0 0 10px 0;
      }

      .btn-logout {
        margin-top: auto;
        padding: 10px 20px;
        margin-bottom: 20px;
        background-color: #ff4c4c;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        cursor: pointer;
        transition: background 0.3s, transform 0.2s;
      }

      .btn-logout:hover {
        background-color: #ff1f1f;
        transform: scale(1.05);
      }

      @media (max-width: 768px) {
        .dashboard-layout {
          flex-direction: column;
        }

        .sidebar {
          width: 100%;
          flex-direction: row;
          overflow-x: auto;
        }

        .sidebar a {
          flex: 1;
          text-align: center;
        }

        .btn-logout {
          margin-bottom: 10px;
        }
      }
    </style>

    <!-- Navbar -->
    <div class="navbar">
      <div class="logo">GrowUp Dashboard</div>
      <div class="user">Hello, ${user.username} (${user.role?.name || "N/A"})</div>
    </div>

    <!-- Layout -->
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <div class="sidebar">
        <a href="#">Dashboard</a>
        <a href="#">Profile</a>
        <a href="#">Settings</a>
        <button class="btn-logout" id="logoutBtn">Logout</button>
      </div>

      <!-- Main content -->
      <div class="main-content">
        <div class="welcome">Welcome back, ${user.username}!</div>

        <div class="cards">
          <div class="card">
            <h3>Total Users</h3>
            <p>12</p>
          </div>
          <div class="card">
            <h3>Active Tasks</h3>
            <p>7</p>
          </div>
          <div class="card">
            <h3>Messages</h3>
            <p>3</p>
          </div>
          <div class="card">
            <h3>Notifications</h3>
            <p>5</p>
          </div>
        </div>
      </div>
    </div>
  `;

  // Logout handler
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "/"; // redirect ke login
  });
}
