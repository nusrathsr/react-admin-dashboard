export default function Cards() {
  const cardStyle = {
    padding: "20px",
    background: "white",
    borderRadius: "12px",
    width: "200px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  };

  return (
    <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
      <div style={cardStyle}>
        <h3>Users</h3>
        <p>1,245</p>
      </div>

      <div style={cardStyle}>
        <h3>Revenue</h3>
        <p>$8,320</p>
      </div>

      <div style={cardStyle}>
        <h3>Orders</h3>
        <p>320</p>
      </div>
    </div>
  );
}