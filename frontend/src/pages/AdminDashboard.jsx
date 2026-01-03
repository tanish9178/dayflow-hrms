import { Link, useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const cardStyle = {
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "8px",
    width: "200px",
    textAlign: "center",
    cursor: "pointer",
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        <Link to="/employees" style={cardStyle}>Employees</Link>
        <Link to="/leave" style={cardStyle}>Leave Approvals</Link>
        <Link to="/attendance" style={cardStyle}>Attendance</Link>
        <Link to="/payroll" style={cardStyle}>Payroll</Link>
      </div>

      
    </div>
  );
}

export default AdminDashboard;
