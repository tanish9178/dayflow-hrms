import { Link, useNavigate } from "react-router-dom";

function EmployeeDashboard() {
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
      <h1>Employee Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        <Link to="/profile" style={cardStyle}>Profile</Link>
        <Link to="/attendance" style={cardStyle}>Attendance</Link>
        <Link to="/leave" style={cardStyle}>Leave</Link>
        <Link to="/payroll" style={cardStyle}>Salary</Link>
      </div>

      
    </div>
  );
}

export default EmployeeDashboard;
