import { useEffect, useState } from "react";

export default function Settings() {
  const [username, setUsername] = useState("Admin");
  const [email, setEmail] = useState("admin@example.com");
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState("light");
  const [saved, setSaved] = useState(false);

  // Load saved settings
  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("settings"));

    if (savedSettings) {
      setUsername(savedSettings.username || "Admin");
      setEmail(savedSettings.email || "admin@example.com");
      setNotifications(savedSettings.notifications ?? true);
      setTheme(savedSettings.theme || "light");
    }
  }, []);

  const handleSave = () => {
    const settings = {
      username,
      email,
      notifications,
      theme,
    };

    localStorage.setItem("settings", JSON.stringify(settings));

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={container(theme)}>
      <h1>Settings</h1>

      {/* PROFILE */}
      <div style={card(theme)}>
        <h2>Profile</h2>

        <label style={label}>Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input(theme)}
        />

        <label style={label}>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input(theme)}
        />
      </div>

      {/* PREFERENCES */}
      <div style={card(theme)}>
        <h2>Preferences</h2>

        <div style={row}>
          <span>Enable Notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
        </div>

        <div style={row}>
          <span>Theme</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            style={input(theme)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>

      {/* SAVE BUTTON */}
      <button onClick={handleSave} style={button}>
        Save Changes
      </button>

      {saved && <p style={success}>Settings saved ✔</p>}
    </div>
  );
}

/* ================= STYLES ================= */

const container = (theme) => ({
  padding: "20px",
  minHeight: "100vh",
  background: theme === "dark" ? "#0b1220" : "#f4f6f8",
  color: theme === "dark" ? "white" : "#111",
});

const card = (theme) => ({
  background: theme === "dark" ? "#1f2937" : "white",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  maxWidth: "500px",
});

const label = {
  display: "block",
  marginTop: "10px",
  fontWeight: "bold",
};

const input = (theme) => ({
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  background: theme === "dark" ? "#111827" : "white",
  color: theme === "dark" ? "white" : "black",
});

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "15px",
  alignItems: "center",
};

const button = {
  marginTop: "20px",
  padding: "10px 15px",
  background: "#3b82f6",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const success = {
  marginTop: "10px",
  color: "#22c55e",
  fontWeight: "bold",
};