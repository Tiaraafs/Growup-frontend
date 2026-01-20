import { renderLogin } from "./pages/login.page";
import { renderDashboard } from "./pages/dashboard.page";

const user = localStorage.getItem("user");

if (user) {
  renderDashboard();
} else {
  renderLogin();
}
