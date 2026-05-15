import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>Admin Panel</h2>

      <NavLink to="/" style={styles.link}>
        🏠 Dashboard
      </NavLink>

      <NavLink to="/users" style={styles.link}>
        👤 Users
      </NavLink>

      <NavLink to="/settings" style={styles.link}>
        ⚙️ Settings
      </NavLink>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "240px",
    background: "#111827",
    color: "white",
    height: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  logo: {
    marginBottom: "30px"
  },

  link: {
    color: "white",
    textDecoration: "none",
    padding: "12px",
    borderRadius: "8px",
    background: "#1f2937"
  }
};