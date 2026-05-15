import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Users</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginTop: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              style={{
                background: "white",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>{user.company.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}