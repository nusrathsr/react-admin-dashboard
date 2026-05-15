import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Sidebar() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div
      style={{
        width: "200px",
        background: darkMode ? "#111827" : "#0f172a",
        color: "white",
        padding: "20px",
        height: "100vh",
      }}
    >
      <h2>Admin Panel</h2>

      <button onClick={toggleTheme} style={{ marginBottom: "20px" }}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <NavLink to="/" style={linkStyle}>
        Dashboard
      </NavLink>

      <NavLink to="/users" style={linkStyle}>
        Users
      </NavLink>

      <NavLink to="/settings" style={linkStyle}>
        Settings
      </NavLink>
    </div>
  );
}

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "10px",
  marginTop: "10px",
  textDecoration: "none",
  color: "white",
  background: isActive ? "#3b82f6" : "#1e293b",
  borderRadius: "6px",
});