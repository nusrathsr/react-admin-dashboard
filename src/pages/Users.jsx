import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  const { darkMode } = useTheme();

  const usersPerPage = 3;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage)
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const totalUsers = users.length;

  const totalCompanies = new Set(
    users.map((user) => user.company?.name).filter(Boolean)
  ).size;

  const openUser = (user) => {
    setSelectedUser(user);
  };

  if (loading)
    return (
      <h2 style={{ padding: "20px" }}>
        Loading users...
      </h2>
    );

  if (error)
    return (
      <h2
        style={{
          color: "red",
          padding: "20px",
        }}
      >
        {error}
      </h2>
    );

  /* ================= STYLES ================= */

  const layout = {
    minHeight: "100vh",
    background: darkMode ? "#0b1220" : "#f4f6f8",
    color: darkMode ? "white" : "#111",
  };

  const main = {
    padding: "20px",
  };

  const cardRow = {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "20px",
  };

  const cardStyle = {
    background: darkMode ? "#1f2937" : "white",
    color: darkMode ? "white" : "#111",
    padding: "15px",
    borderRadius: "10px",
    minWidth: "150px",
    textAlign: "center",
    boxShadow: darkMode
      ? "0 2px 8px rgba(0,0,0,0.6)"
      : "0 2px 8px rgba(0,0,0,0.1)",
  };

  const searchBox = {
    padding: "10px",
    width: "300px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: darkMode ? "#1f2937" : "white",
    color: darkMode ? "white" : "black",
  };

  const userCard = {
    background: darkMode ? "#1f2937" : "white",
    color: darkMode ? "white" : "#111",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "10px",
    cursor: "pointer",
    boxShadow: darkMode
      ? "0 2px 8px rgba(0,0,0,0.6)"
      : "0 2px 8px rgba(0,0,0,0.1)",
  };

  const pagination = {
    marginTop: "20px",
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    alignItems: "center",
  };

  const btn = {
    padding: "8px 12px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  const modalOverlay = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const modalBox = {
    background: darkMode ? "#1f2937" : "white",
    color: darkMode ? "white" : "#111",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
  };

  const closeBtn = {
    marginTop: "15px",
    padding: "8px 12px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  return (
    <div style={layout}>
      <div style={main}>
        <h1>Users Dashboard</h1>

        {/* STATS */}
        <div style={cardRow}>
          <div style={cardStyle}>
            <h3>Total Users</h3>
            <p>{totalUsers}</p>
          </div>

          <div style={cardStyle}>
            <h3>Companies</h3>
            <p>{totalCompanies}</p>
          </div>

          <div style={cardStyle}>
            <h3>Active Users</h3>
            <p>{Math.floor(totalUsers * 0.7)}</p>
          </div>
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchBox}
        />

        {/* USERS */}
        <div style={{ marginTop: "20px" }}>
          {currentUsers.length === 0 ? (
            <p>No users found</p>
          ) : (
            currentUsers.map((user) => (
              <div
                key={user.id}
                onClick={() => openUser(user)}
                style={userCard}
              >
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <p>{user.company?.name}</p>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        <div style={pagination}>
          <button
            onClick={() =>
              setCurrentPage((p) => Math.max(p - 1, 1))
            }
            disabled={currentPage === 1}
            style={btn}
          >
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((p) =>
                Math.min(p + 1, totalPages)
              )
            }
            disabled={currentPage === totalPages}
            style={btn}
          >
            Next
          </button>
        </div>

        {/* MODAL */}
        {selectedUser && (
          <div
            style={modalOverlay}
            onClick={() => setSelectedUser(null)}
          >
            <div
              style={modalBox}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{selectedUser.name}</h2>
              <p>Email: {selectedUser.email}</p>
              <p>Phone: {selectedUser.phone}</p>
              <p>Website: {selectedUser.website}</p>
              <p>Company: {selectedUser.company?.name}</p>

              <button
                onClick={() => setSelectedUser(null)}
                style={closeBtn}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}